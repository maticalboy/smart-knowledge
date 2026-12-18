from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.exceptions import BusinessError
from app.core.security import DUMMY_HASH, hash_password, verify_password
from app.models import User
from app.schemas.user import UserCreate


def find_user_by_username(db: Session, username: str) -> User | None:
    return db.scalar(select(User).where(User.username == username))


def register_user(db: Session, data: UserCreate) -> User:
    if find_user_by_username(db, data.username) is not None:
        raise BusinessError("用户名已存在", 409)

    user = User(
        username=data.username,
        password_hash=hash_password(data.password),
        is_active=True,
    )
    try:
        db.add(user)
        db.commit()
    except IntegrityError:
        db.rollback()
        # 唯一约束处理并发注册；确认确实发生用户名冲突。
        if find_user_by_username(db, data.username) is not None:
            raise BusinessError("用户名已存在", 409) from None
        raise
    except Exception:
        db.rollback()
        raise
    return user


def authenticate_user(db: Session, username: str, password: str) -> User | None:
    if not (1 <= len(username) <= 50 and 1 <= len(password) <= 128):
        return None

    user = find_user_by_username(db, username)
    stored_hash = user.password_hash if user else DUMMY_HASH
    valid = verify_password(password, stored_hash)
    if user is None or not valid or not user.is_active:
        return None
    return user

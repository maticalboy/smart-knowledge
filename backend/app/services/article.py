from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.core.exceptions import ArticleNotFoundError
from app.models import Article
from app.schemas.article import ArticleCreate, ArticleUpdate


def get_article(db: Session, user_id: int, article_id: int) -> Article:
    article = db.scalar(
        select(Article).where(
            Article.id == article_id,
            Article.owner_id == user_id,
        )
    )
    if article is None:
        raise ArticleNotFoundError()
    return article


def list_articles(
    db: Session,
    user_id: int,
    page: int,
    page_size: int,
    keyword: str,
) -> tuple[int, list[Article]]:
    conditions = [Article.owner_id == user_id]
    keyword = keyword.strip()
    if keyword:
        conditions.append(Article.title.contains(keyword, autoescape=True))

    total = db.scalar(select(func.count()).select_from(Article).where(*conditions)) or 0

    rows = db.scalars(
        select(Article).where(*conditions).order_by(Article.id.desc()).offset((page - 1) * page_size).limit(page_size)
    ).all()
    return total, list(rows)


def create_article(db: Session, user_id: int, data: ArticleCreate) -> Article:
    article = Article(owner_id=user_id, **data.model_dump())
    try:
        db.add(article)
        db.flush()
        db.refresh(article)  # 获取数据库生成的 created_at 等值，提交前读取
        db.commit()
    except Exception:
        db.rollback()
        raise
    return article


def update_article(
    db: Session,
    user_id: int,
    article_id: int,
    data: ArticleUpdate,
) -> Article:
    article = get_article(db, user_id, article_id)
    try:
        article.title = data.title
        article.content = data.content
        db.commit()
    except Exception:
        db.rollback()
        raise
    return article


def delete_article(db: Session, user_id: int, article_id: int) -> None:
    article = get_article(db, user_id, article_id)
    try:
        db.delete(article)
        db.commit()
    except Exception:
        db.rollback()
        raise

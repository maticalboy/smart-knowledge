from typing import Annotated

from fastapi import APIRouter, Path, Query, Response

from app.api.deps import CurrentUser, DbSession
from app.schemas.article import ArticleCreate, ArticlePage, ArticleRead, ArticleUpdate
from app.services import article as service

router = APIRouter(prefix="/articles", tags=["文章"])
ArticleId = Annotated[int, Path(gt=0)]


@router.get("", response_model=ArticlePage)
def list_articles(
    db: DbSession,
    user: CurrentUser,
    page: Annotated[int, Query(ge=1)] = 1,
    page_size: Annotated[int, Query(ge=1, le=100)] = 20,
    keyword: Annotated[str, Query(max_length=100)] = "",
):
    total, rows = service.list_articles(db, user.id, page, page_size, keyword)
    return ArticlePage(
        total=total,
        page=page,
        page_size=page_size,
        data=[ArticleRead.model_validate(row) for row in rows],
    )


@router.post("", response_model=ArticleRead, status_code=201)
def create_article(data: ArticleCreate, db: DbSession, user: CurrentUser):
    return service.create_article(db, user.id, data)


@router.get("/{article_id}", response_model=ArticleRead)
def get_article(article_id: ArticleId, db: DbSession, user: CurrentUser):
    return service.get_article(db, user.id, article_id)


@router.put("/{article_id}", response_model=ArticleRead)
def update_article(
    article_id: ArticleId,
    data: ArticleUpdate,
    db: DbSession,
    user: CurrentUser,
):
    return service.update_article(db, user.id, article_id, data)


@router.delete("/{article_id}", status_code=204, response_class=Response)
def delete_article(article_id: ArticleId, db: DbSession, user: CurrentUser):
    service.delete_article(db, user.id, article_id)
    return Response(status_code=204)

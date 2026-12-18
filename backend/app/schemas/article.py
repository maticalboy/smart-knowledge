from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class ArticleCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    content: str = Field(min_length=1, max_length=10000)


class ArticleUpdate(ArticleCreate):
    pass


class ArticleRead(ArticleCreate):
    id: int
    owner_id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


class ArticlePage(BaseModel):
    total: int
    page: int
    page_size: int
    data: list[ArticleRead]

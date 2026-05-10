from pydantic import BaseModel, field_validator, Field
from typing import Literal, Dict, Any

class CipherOptions(BaseModel):
    special_chars: Literal["keep", "strip_keep_spaces", "strip_all"] = "keep"
    case: Literal["preserve", "upper", "lower"] = "preserve"

class CipherRequest(BaseModel):
    text: str
    mode: Literal["encrypt", "decrypt"]
    options: CipherOptions = CipherOptions()
    params: Dict[str, Any] = Field(default_factory=dict)

    @field_validator("text")
    @classmethod
    def text_must_not_be_empty(cls, v: str):
        if not v.strip():
            raise ValueError("text must not be empty")
        return v

class CipherResponse(BaseModel):
    result: str

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from schemas import ChatRequest, ChatResponse, ChatMessageResponse
from models import ChatMessage
from services import ai_service

router = APIRouter(prefix="/api/coach", tags=["coach"])


@router.post("/chat", response_model=ChatResponse)
def chat_with_coach(request: ChatRequest, db: Session = Depends(get_db)):
    """Chat with the AI fitness coach."""
    try:
        # Get conversation history
        history = db.query(ChatMessage).filter(
            ChatMessage.user_id == request.user_id
        ).order_by(ChatMessage.id).all()

        # Convert to dict format for service
        history_list = [
            {"role": msg.role, "content": msg.content} for msg in history
        ]

        # Get response from Claude
        response_text = ai_service.chat_with_coach(
            request.message,
            history_list
        )

        # Save user message
        user_msg = ChatMessage(
            user_id=request.user_id,
            role="user",
            content=request.message
        )
        db.add(user_msg)

        # Save assistant response
        assistant_msg = ChatMessage(
            user_id=request.user_id,
            role="assistant",
            content=response_text
        )
        db.add(assistant_msg)
        db.commit()

        # Get updated conversation
        updated_history = db.query(ChatMessage).filter(
            ChatMessage.user_id == request.user_id
        ).order_by(ChatMessage.id).all()

        return ChatResponse(
            response=response_text,
            messages=[ChatMessageResponse.model_validate(msg) for msg in updated_history]
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/history/{user_id}", response_model=list[ChatMessageResponse])
def get_chat_history(user_id: str, db: Session = Depends(get_db)):
    """Get chat history for a user."""
    messages = db.query(ChatMessage).filter(
        ChatMessage.user_id == user_id
    ).order_by(ChatMessage.id).all()
    return messages


@router.delete("/history/{user_id}")
def clear_chat_history(user_id: str, db: Session = Depends(get_db)):
    """Clear chat history for a user."""
    db.query(ChatMessage).filter(ChatMessage.user_id == user_id).delete()
    db.commit()
    return {"message": "Chat history cleared"}

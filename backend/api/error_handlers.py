from fastapi import Request, HTTPException
from fastapi.responses import JSONResponse
from typing import Union

async def http_exception_handler(request: Request, exc: HTTPException):
    """Global handler for HTTP exceptions"""
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "error": {
                "code": "HTTP_ERROR",
                "message": str(exc.detail) if hasattr(exc, 'detail') else "An error occurred"
            }
        }
    )

async def validation_exception_handler(request: Request, exc: Exception):
    """Global handler for validation exceptions"""
    return JSONResponse(
        status_code=422,
        content={
            "error": {
                "code": "VALIDATION_ERROR",
                "message": f"Validation error: {str(exc)}"
            }
        }
    )

async def general_exception_handler(request: Request, exc: Exception):
    """Global handler for general exceptions"""
    return JSONResponse(
        status_code=500,
        content={
            "error": {
                "code": "INTERNAL_ERROR",
                "message": "An internal server error occurred"
            }
        }
    )
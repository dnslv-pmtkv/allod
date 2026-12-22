REST_FRAMEWORK = {
    "EXCEPTION_HANDLER": "allod.core.exception_handler.custom_exception_handler",
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework_simplejwt.authentication.JWTAuthentication",
    ],
}

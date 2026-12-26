from django.contrib import admin

from allod.core.admin import BaseModelAdmin
from allod.users.models import User


@admin.register(User)
class UserAdmin(BaseModelAdmin):
    list_display = ("id", "username", "created_at", "updated_at")
    search_fields = ("username",)
    readonly_fields = ("last_login",)

    fieldsets = (
        (None, {"fields": ["username", "last_login", "is_superuser"]}),
        ("Timestamps", {"fields": ["created_at", "updated_at"]}),
    )

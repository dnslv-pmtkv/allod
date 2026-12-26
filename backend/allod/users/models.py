from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.db import models

from allod.core.models import BaseModel


class UserManager(BaseUserManager):
    def create_user(self, *, username: str, password: str):
        user = self.model(username=username, is_superuser=False)
        user.set_password(password)
        user.full_clean()
        user.save()

        return user

    def create_superuser(self, *, username: str, password: str):
        user = self.create_user(username=username, password=password)
        user.is_superuser = True
        user.save(update_fields=["is_superuser"])

        return user


class User(BaseModel, AbstractBaseUser, PermissionsMixin):
    username = models.CharField(max_length=128, unique=True)

    objects = UserManager()

    EMAIL_FIELD = "username"
    USERNAME_FIELD = "username"

    def __str__(self):
        return self.username

    @property
    def is_staff(self):
        return True

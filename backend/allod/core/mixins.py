from collections.abc import Sequence

from rest_framework.permissions import BasePermission, IsAuthenticated

PermissionClassesType = Sequence[type[BasePermission]]


class PrivateApiMixin:
    permission_classes: PermissionClassesType = (IsAuthenticated,)


class PublicApiMixin:
    authentication_classes = ()
    permission_classes = ()

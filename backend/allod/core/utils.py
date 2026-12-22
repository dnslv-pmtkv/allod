from collections import defaultdict
from collections.abc import Callable, Iterable
from typing import TypeVar

from django.utils.timezone import now as django_now

T = TypeVar("T")
K = TypeVar("K")


def now():
    return django_now()


def find[T](iterable: Iterable[T], condition: Callable[[T], bool]) -> T | None:
    for i in iterable:
        if condition(i):
            return i

    return None


def group_by[T, K](iterable: Iterable[T], key: Callable[[T], K]) -> dict[K, list[T]]:
    groups: defaultdict[K, list[T]] = defaultdict(list)

    for item in iterable:
        groups[key(item)].append(item)

    return dict(groups)


def index_by[T, K](iterable: Iterable[T], key: Callable[[T], K]) -> dict[K, T]:
    return {key(item): item for item in iterable}

#!/bin/bash
set -e

POSTGRES_USERNAME="allod"
DATABASE_NAME="allod"

usage() {
  cat <<EOF
Usage: $(basename "$0") [options]

Options:
  -u USERNAME   Postgres username (default: allod)
  -d DATABASE   Database name (default: allod)
  -h            Show this help message
EOF
}

while getopts ":u:d:h" opt; do
  case "$opt" in
  u)
    POSTGRES_USERNAME="$OPTARG"
    ;;
  d)
    DATABASE_NAME="$OPTARG"
    ;;
  h)
    usage
    exit 0
    ;;
  \?)
    echo "Invalid option: -$OPTARG" >&2
    usage
    exit 1
    ;;
  :)
    echo "Option -$OPTARG requires an argument." >&2
    usage
    exit 1
    ;;
  esac
done

echo "Using postgres user: $POSTGRES_USERNAME"
echo "Using database name: $DATABASE_NAME"

role_exists=$(
  psql -X -d postgres -tA -v ON_ERROR_STOP=1 -v username="$POSTGRES_USERNAME" <<'SQL'
SELECT 1 FROM pg_roles WHERE rolname = :'username';
SQL
)

if [[ "$role_exists" != "1" ]]; then
  echo "Creating superuser: $POSTGRES_USERNAME"
  createuser --superuser "$POSTGRES_USERNAME"
fi

dropdb --if-exists "$DATABASE_NAME"
createdb -O "$POSTGRES_USERNAME" "$DATABASE_NAME"

python manage.py migrate

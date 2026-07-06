"""adding kickoff time to fixture table

Revision ID: 06c90bf32998
Revises: 7806c6fbe813
Create Date: 2026-07-06 00:54:32.117262

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '06c90bf32998'
down_revision: Union[str, Sequence[str], None] = '7806c6fbe813'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    with op.batch_alter_table('fixtures', schema=None) as batch_op:
        batch_op.add_column(sa.Column('kickoff', sa.DateTime(), nullable=True))

    with op.batch_alter_table('groups', schema=None) as batch_op:
        batch_op.create_foreign_key(
            'fk_groups_owner_id_users', 'users', ['owner_id'], ['id']
        )


def downgrade() -> None:
    """Downgrade schema."""
    with op.batch_alter_table('groups', schema=None) as batch_op:
        batch_op.drop_constraint('fk_groups_owner_id_users', type_='foreignkey')

    with op.batch_alter_table('fixtures', schema=None) as batch_op:
        batch_op.drop_column('kickoff')
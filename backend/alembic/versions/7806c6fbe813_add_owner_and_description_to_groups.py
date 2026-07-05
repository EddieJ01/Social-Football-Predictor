"""add owner and description to groups

Revision ID: 7806c6fbe813
Revises: aee299362fdd
Create Date: 2026-07-05 23:36:11.502884

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '7806c6fbe813'
down_revision: Union[str, Sequence[str], None] = 'aee299362fdd'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    with op.batch_alter_table('groups', schema=None) as batch_op:
        batch_op.add_column(sa.Column('description', sa.String(), nullable=False))
        batch_op.add_column(sa.Column('owner_id', sa.Integer(), nullable=False))
        batch_op.create_foreign_key(
            'fk_groups_owner_id_users', 'users', ['owner_id'], ['id']
        )


def downgrade() -> None:
    """Downgrade schema."""
    with op.batch_alter_table('groups', schema=None) as batch_op:
        batch_op.drop_constraint('fk_groups_owner_id_users', type_='foreignkey')
        batch_op.drop_column('owner_id')
        batch_op.drop_column('description')
"""update_predictions_model

Revision ID: 2ea545f3be1a
Revises: 04be243dcf07
Create Date: 2026-07-02 14:14:32.060167

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '2ea545f3be1a'
down_revision: Union[str, Sequence[str], None] = '04be243dcf07'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    # 1. Wrap the changes inside a batch block for the 'predictions' table
    with op.batch_alter_table('predictions') as batch_op:
        # Notice we change 'op.' to 'batch_op.' and drop the table name argument
        batch_op.add_column(sa.Column('fixture_id', sa.Integer(), nullable=False))
        batch_op.create_foreign_key('fk_predictions_fixtures', 'fixtures', ['fixture_id'], ['id'])


def downgrade() -> None:
    """Downgrade schema."""
    # 2. Do the exact same thing for the downgrade block
    with op.batch_alter_table('predictions') as batch_op:
        # We pass the constraint name we defined above to safely drop it
        batch_op.drop_constraint('fk_predictions_fixtures', type_='foreignkey')
        batch_op.drop_column('fixture_id')
"""seed_premier_league_teams

Revision ID: b49e1aca2b6a
Revises: 
Create Date: 2026-07-02 11:59:14.278897

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'b49e1aca2b6a'
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.bulk_insert(
        sa.table('teams', 
                 sa.column('id', sa.Integer),
                 sa.column('name', sa.String)
        ),
        [
            {'name': 'Arsenal'},
            {'name': 'Aston Villa'},
            {'name': 'Bournemouth'},
            {'name': 'Brentford'},
            {'name': 'Brighton & Hove Albion'},
            {'name': 'Chelsea'},
            {'name': 'Coventry City'},
            {'name': 'Crystal Palace'},
            {'name': 'Everton'},
            {'name': 'Fulham'},
            {'name': 'Hull City'},
            {'name': 'Ipswich Town'},
            {'name': 'Leeds United'},
            {'name': 'Liverpool'},
            {'name': 'Manchester City'},
            {'name': 'Manchester United'},
            {'name': 'Newcastle United'},
            {'name': 'Nottingham Forest'},
            {'name': 'Sunderland'},
            {'name': 'Tottenham Hotspur'}
        ]
    )


def downgrade() -> None:
    """Downgrade schema."""
    team_names = [
        'Arsenal', 'Aston Villa', 'Bournemouth', 'Brentford', 'Brighton & Hove Albion',
        'Chelsea', 'Coventry City', 'Crystal Palace', 'Everton', 'Fulham', 'Hull City',
        'Ipswich Town', 'Leeds United', 'Liverpool', 'Manchester City', 'Manchester United',
        'Newcastle United', 'Nottingham Forest', 'Sunderland', 'Tottenham Hotspur'
    ]
    
    # Creates a safe SQL command: DELETE FROM teams WHERE name IN ('Arsenal', 'Aston Villa', ...)
    teams_table = sa.table('teams', sa.column('name', sa.String))
    op.execute(
        teams_table.delete().where(teams_table.c.name.in_(team_names))
    )

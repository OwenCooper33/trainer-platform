"""create initial tables

Revision ID: 0001
Revises:
Create Date: 2024-06-06
"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = "0001"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "users",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("email", sa.String(), nullable=False, unique=True),
        sa.Column("password_hash", sa.String(), nullable=False),
        sa.Column("created_at", sa.DateTime(), server_default=sa.func.now(), nullable=False),
    )

    op.create_table(
        "workouts",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("user_id", sa.Integer(), sa.ForeignKey("users.id"), nullable=False),
        sa.Column("name", sa.String(), nullable=False),
        sa.Column("focus", sa.String(), nullable=False),
        sa.Column("duration_s", sa.Integer(), nullable=False),
        sa.Column("tss_est", sa.Integer(), nullable=False),
        sa.Column("structure_json", sa.JSON(), nullable=False),
    )

    op.create_table(
        "rides",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("user_id", sa.Integer(), sa.ForeignKey("users.id"), nullable=False),
        sa.Column("start_time", sa.DateTime(), server_default=sa.func.now(), nullable=False),
        sa.Column("duration_s", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("tss", sa.Float(), nullable=False, server_default="0"),
        sa.Column("if_value", sa.Float(), nullable=False, server_default="0"),
        sa.Column("np", sa.Float(), nullable=False, server_default="0"),
        sa.Column("source", sa.String(), nullable=False, server_default="upload"),
    )

    op.create_table(
        "ride_samples",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("ride_id", sa.Integer(), sa.ForeignKey("rides.id"), nullable=False),
        sa.Column("ts_offset_s", sa.Integer(), nullable=False),
        sa.Column("power", sa.Float(), nullable=True),
        sa.Column("hr", sa.Float(), nullable=True),
        sa.Column("cadence", sa.Float(), nullable=True),
    )

    op.create_table(
        "ftp_history",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("user_id", sa.Integer(), sa.ForeignKey("users.id"), nullable=False),
        sa.Column("ftp", sa.Float(), nullable=False),
        sa.Column("measured_at", sa.DateTime(), server_default=sa.func.now(), nullable=False),
    )


def downgrade() -> None:
    op.drop_table("ftp_history")
    op.drop_table("ride_samples")
    op.drop_table("rides")
    op.drop_table("workouts")
    op.drop_table("users")

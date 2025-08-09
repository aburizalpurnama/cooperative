import { Model, DataTypes, type CreationOptional, type InferAttributes, type InferCreationAttributes } from "sequelize";
import { sequelize } from "..";

export interface CooperativeBalance extends Model<InferAttributes<CooperativeBalance>, InferCreationAttributes<CooperativeBalance>> {
  id: CreationOptional<number>;
  app_id: string;
  created_on: CreationOptional<Date>;
  modified_on?: Date | null;
  deleted_on?: Date | null;
  cooperative_id: number;
  cooperative_name: string;
  type: "principal" | "mandatory" | "voluntary" | "other";
  amount?: string | null; // DECIMAL stored as string by default
}

export const CooperativeBalance = sequelize.define<CooperativeBalance>(
  "cooperative_balances",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    app_id: {
      type: DataTypes.STRING,
      allowNull: false
    },
    created_on: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    modified_on: {
      type: DataTypes.DATE,
      allowNull: true
    },
    deleted_on: {
      type: DataTypes.DATE,
      allowNull: true
    },
    cooperative_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    cooperative_name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    type: {
      type: DataTypes.ENUM("principal", "mandatory", "voluntary", "other"),
      allowNull: false
    },
    amount: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: true
    }
  },
  {
    tableName: "cooperative_balances",
    schema: "public",
    timestamps: false,
    paranoid: true,
    underscored: true,
    freezeTableName: true
  }
);

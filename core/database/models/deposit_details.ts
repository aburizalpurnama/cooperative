import { Model, DataTypes, type CreationOptional, type InferAttributes, type InferCreationAttributes } from "sequelize";
import { sequelize } from "..";

export interface DepositDetail extends Model<InferAttributes<DepositDetail>, InferCreationAttributes<DepositDetail>> {
  id: CreationOptional<number>;
  app_id: string;
  created_on: CreationOptional<Date>;
  modified_on?: Date | null;
  deleted_on?: Date | null;
  deposit_id: number;
  amount: string; // decimal
  type: "debit" | "credit";
}

export const DepositDetail = sequelize.define<DepositDetail>(
  "deposit_details",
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
    deposit_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    amount: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false
    },
    type: {
      type: DataTypes.ENUM("debit", "credit"),
      allowNull: false,
      defaultValue: "credit"
    }
  },
  {
    tableName: "deposit_details",
    schema: "public",
    timestamps: false,
    paranoid: true,
    underscored: true,
    freezeTableName: true
  }
);

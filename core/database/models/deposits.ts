import { Model, DataTypes, type CreationOptional, type InferAttributes, type InferCreationAttributes } from "sequelize";
import { sequelize } from "..";

export interface Deposit extends Model<InferAttributes<Deposit>, InferCreationAttributes<Deposit>> {
  id: CreationOptional<number>;
  app_id: string;
  created_on: CreationOptional<Date>;
  modified_on?: Date | null;
  deleted_on?: Date | null;
  cooperative_id: number;
  member_id: number;
  member_name: string;
  member_member_no: string;
  type: "principal" | "mandatory" | "voluntary" | "other";
  purpose: string;
}

export const Deposit = sequelize.define<Deposit>(
  "deposits",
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
    member_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    member_name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    member_member_no: {
      type: DataTypes.STRING,
      allowNull: false
    },
    type: {
      type: DataTypes.ENUM("principal", "mandatory", "voluntary", "other"),
      allowNull: false
    },
    purpose: {
      type: DataTypes.STRING,
      allowNull: false
    }
  },
  {
    tableName: "deposits",
    schema: "public",
    timestamps: false,
    paranoid: true,
    underscored: true,
    freezeTableName: true
  }
);

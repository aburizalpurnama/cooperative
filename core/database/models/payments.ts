import { Model, DataTypes, type CreationOptional, type InferAttributes, type InferCreationAttributes } from "sequelize";
import { sequelize } from "..";

export interface Payment extends Model<InferAttributes<Payment>, InferCreationAttributes<Payment>> {
  id: CreationOptional<number>;
  app_id: string;
  created_on: CreationOptional<Date>;
  modified_on?: Date | null;
  deleted_on?: Date | null;
  member_id: number;
  member_name: string;
  member_member_no: string;
  date: Date;
  type: "principal" | "mandatory" | "voluntary" | "other" | "loan";
  deposit_id?: number | null;
  loan_id?: number | null;
  amount: string;
  method: "bank_transfer" | "va" | "teller";
}

export const Payment = sequelize.define<Payment>(
  "payments",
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
    date: {
      type: DataTypes.DATE,
      allowNull: false
    },
    type: {
      type: DataTypes.ENUM("principal", "mandatory", "voluntary", "other", "loan"),
      allowNull: false
    },
    deposit_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: null
    },
    loan_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: null
    },
    amount: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false
    },
    method: {
      type: DataTypes.ENUM("bank_transfer", "va", "teller"),
      allowNull: false
    }
  },
  {
    tableName: "payments",
    schema: "public",
    timestamps: false,
    paranoid: true,
    underscored: true,
    freezeTableName: true
  }
);

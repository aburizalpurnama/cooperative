import { Model, DataTypes, type CreationOptional, type InferAttributes, type InferCreationAttributes } from "sequelize";
import { sequelize } from "..";

export interface Loan extends Model<InferAttributes<Loan>, InferCreationAttributes<Loan>> {
  id: CreationOptional<number>;
  app_id: string;
  created_on: CreationOptional<Date>;
  modified_on?: Date | null;
  deleted_on?: Date | null;
  cooperative_id: number;
  member_id: number;
  member_name: string;
  member_member_no: string;
  loan_number: string;
  date: Date;
  purpose: string;
  tenor: number;
  principal: string;
  principal_paid: string;
  interest_pcnt: string; // decimal(5,2)
  interest: string;
  interest_paid: string;
  status: "requested" | "rejected" | "unpaid" | "paid";
  note?: string | null;
}

export const Loan = sequelize.define<Loan>(
  "loans",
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
    loan_number: {
      type: DataTypes.STRING,
      allowNull: false
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false
    },
    purpose: {
      type: DataTypes.STRING,
      allowNull: false
    },
    tenor: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    principal: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false
    },
    principal_paid: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
      defaultValue: 0
    },
    interest_pcnt: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: false
    },
    interest: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
      defaultValue: 0
    },
    interest_paid: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
      defaultValue: 0
    },
    status: {
      type: DataTypes.ENUM("requested", "rejected", "unpaid", "paid"),
      allowNull: false,
      defaultValue: "requested"
    },
    note: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  },
  {
    tableName: "loans",
    schema: "public",
    timestamps: false,
    paranoid: true,
    underscored: true,
    freezeTableName: true
  }
);

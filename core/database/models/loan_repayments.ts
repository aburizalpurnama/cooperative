import { Model, DataTypes, type CreationOptional, type InferAttributes, type InferCreationAttributes } from "sequelize";
import { sequelize } from "..";

export interface LoanRepayment extends Model<InferAttributes<LoanRepayment>, InferCreationAttributes<LoanRepayment>> {
  id: CreationOptional<number>;
  app_id: string;
  created_on: CreationOptional<Date>;
  modified_on?: Date | null;
  deleted_on?: Date | null;
  loan_id: number;
  num_of_flow: number;
  principal: string;
  principal_paid: string;
  interest: string;
  interest_paid: string;
  status: "unpaid" | "paid";
  due_date: Date;
}

export const LoanRepayment = sequelize.define<LoanRepayment>(
  "loan_repayments",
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
    loan_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    num_of_flow: {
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
    interest: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false
    },
    interest_paid: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
      defaultValue: 0
    },
    status: {
      type: DataTypes.ENUM("unpaid", "paid"),
      allowNull: false,
      defaultValue: "unpaid"
    },
    due_date: {
      type: DataTypes.DATE,
      allowNull: false
    }
  },
  {
    tableName: "loan_repayments",
    schema: "public",
    timestamps: false,
    paranoid: true,
    underscored: true,
    freezeTableName: true
  }
);

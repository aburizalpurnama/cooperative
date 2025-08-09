import { Cooperative } from "./cooperatives";
import { CooperativeBalance } from "./cooperative_balances";
import { Member } from "./members";
import { Deposit } from "./deposits";
import { DepositDetail } from "./deposit_details";
import { Loan } from "./loans";
import { LoanRepayment } from "./loan_repayments";
import { Payment } from "./payments";
import { sequelize } from "..";

/**
 * Associations (based on foreign keys in koperasi.sql)
 */
Cooperative.hasMany(CooperativeBalance, { foreignKey: "cooperative_id", sourceKey: "id", as: "balances" });
CooperativeBalance.belongsTo(Cooperative, { foreignKey: "cooperative_id", as: "cooperative" });

Cooperative.hasMany(Member, { foreignKey: "cooperative_id", sourceKey: "id", as: "members" });
Member.belongsTo(Cooperative, { foreignKey: "cooperative_id", as: "cooperative" });

Member.hasMany(Deposit, { foreignKey: "member_id", sourceKey: "id", as: "deposits" });
Deposit.belongsTo(Member, { foreignKey: "member_id", as: "member" });

Cooperative.hasMany(Deposit, { foreignKey: "cooperative_id", sourceKey: "id", as: "deposits" });
Deposit.belongsTo(Cooperative, { foreignKey: "cooperative_id", as: "cooperative" });

Deposit.hasMany(DepositDetail, { foreignKey: "deposit_id", sourceKey: "id", as: "details" });
DepositDetail.belongsTo(Deposit, { foreignKey: "deposit_id", as: "deposit" });

Member.hasMany(Loan, { foreignKey: "member_id", sourceKey: "id", as: "loans" });
Loan.belongsTo(Member, { foreignKey: "member_id", as: "member" });

Cooperative.hasMany(Loan, { foreignKey: "cooperative_id", sourceKey: "id", as: "loans" });
Loan.belongsTo(Cooperative, { foreignKey: "cooperative_id", as: "cooperative" });

Loan.hasMany(LoanRepayment, { foreignKey: "loan_id", sourceKey: "id", as: "repayments" });
LoanRepayment.belongsTo(Loan, { foreignKey: "loan_id", as: "loan" });

Member.hasMany(Payment, { foreignKey: "member_id", sourceKey: "id", as: "payments" });
Payment.belongsTo(Member, { foreignKey: "member_id", as: "member" });

Deposit.hasMany(Payment, { foreignKey: "deposit_id", sourceKey: "id", as: "payments" });
Payment.belongsTo(Deposit, { foreignKey: "deposit_id", as: "deposit" });

Loan.hasMany(Payment, { foreignKey: "loan_id", sourceKey: "id", as: "payments" });
Payment.belongsTo(Loan, { foreignKey: "loan_id", as: "loan" });

export {
  Cooperative,
  CooperativeBalance,
  Member,
  Deposit,
  DepositDetail,
  Loan,
  LoanRepayment,
  Payment,
  sequelize
};

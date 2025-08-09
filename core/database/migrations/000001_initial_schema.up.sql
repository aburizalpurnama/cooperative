-- Drop enum types if they already exist
DO $$ BEGIN
    DROP TYPE IF EXISTS public.deposit_type CASCADE;
    DROP TYPE IF EXISTS public.deposit_detail_type CASCADE;
    DROP TYPE IF EXISTS public.loan_status CASCADE;
    DROP TYPE IF EXISTS public.payment_type CASCADE;
    DROP TYPE IF EXISTS public.payment_method CASCADE;
END $$;

-- Create enums
CREATE TYPE public.deposit_type AS ENUM ('principal', 'mandatory', 'voluntary', 'other');
CREATE TYPE public.deposit_detail_type AS ENUM ('debit', 'credit');
CREATE TYPE public.loan_status AS ENUM ('requested', 'rejected', 'unpaid', 'paid');
CREATE TYPE public.payment_type AS ENUM ('principal', 'mandatory', 'voluntary', 'other', 'loan');
CREATE TYPE public.payment_method AS ENUM ('bank_transfer', 'va', 'teller');

-- Tables
CREATE TABLE public.cooperatives (
  id int PRIMARY KEY NOT NULL,
  app_id varchar(255) NOT NULL,
  created_on timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  modified_on timestamp DEFAULT NULL,
  deleted_on timestamp DEFAULT NULL,
  name varchar(255) NOT NULL
);

CREATE TABLE public.cooperative_balances (
  id int PRIMARY KEY NOT NULL,
  app_id varchar(255) NOT NULL,
  created_on timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  modified_on timestamp DEFAULT NULL,
  deleted_on timestamp DEFAULT NULL,
  cooperative_id int NOT NULL,
  cooperative_name varchar(255) NOT NULL,
  type deposit_type NOT NULL,
  amount decimal(18,2)
);

CREATE TABLE public.members (
  id int PRIMARY KEY NOT NULL,
  app_id varchar(255) NOT NULL,
  created_on timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  modified_on timestamp DEFAULT NULL,
  deleted_on timestamp DEFAULT NULL,
  cooperative_id int NOT NULL,
  name varchar(255) NOT NULL,
  member_no varchar(255) NOT NULL,
  pin varchar(6) NOT NULL,
  "limit" decimal(18,2) NOT NULL
);

CREATE TABLE public.deposits (
  id int PRIMARY KEY NOT NULL,
  app_id varchar(255) NOT NULL,
  created_on timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  modified_on timestamp DEFAULT NULL,
  deleted_on timestamp DEFAULT NULL,
  cooperative_id int NOT NULL,
  member_id int NOT NULL,
  member_name varchar(255) NOT NULL,
  member_member_no varchar(255) NOT NULL,
  type deposit_type NOT NULL,
  purpose varchar(255) NOT NULL
);

CREATE TABLE public.deposit_details (
  id int PRIMARY KEY NOT NULL,
  app_id varchar(255) NOT NULL,
  created_on timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  modified_on timestamp DEFAULT NULL,
  deleted_on timestamp DEFAULT NULL,
  deposit_id int NOT NULL,
  amount decimal(18,2) NOT NULL,
  type deposit_detail_type NOT NULL DEFAULT 'credit'
);

CREATE TABLE public.loans (
  id int PRIMARY KEY NOT NULL,
  app_id varchar(255) NOT NULL,
  created_on timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  modified_on timestamp DEFAULT NULL,
  deleted_on timestamp DEFAULT NULL,
  cooperative_id int NOT NULL,
  member_id int NOT NULL,
  member_name varchar(255) NOT NULL,
  member_member_no varchar(255) NOT NULL,
  loan_number varchar(255) NOT NULL,
  date timestamp NOT NULL,
  purpose varchar(255) NOT NULL,
  tenor int NOT NULL,
  principal decimal(18,2) NOT NULL,
  principal_paid decimal(18,2) NOT NULL,
  interest_pcnt decimal(5,2) NOT NULL,
  interest decimal(18,2) NOT NULL,
  interest_paid decimal(18,2) NOT NULL,
  status loan_status NOT NULL DEFAULT 'requested',
  note text DEFAULT NULL
);

CREATE TABLE public.loan_repayments (
  id int PRIMARY KEY NOT NULL,
  app_id varchar(255) NOT NULL,
  created_on timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  modified_on timestamp DEFAULT NULL,
  deleted_on timestamp DEFAULT NULL,
  loan_id int NOT NULL,
  num_of_flow int NOT NULL,
  principal decimal(18,2) NOT NULL,
  principal_paid decimal(18,2) NOT NULL,
  interest decimal(18,2) NOT NULL,
  interest_paid decimal(18,2) NOT NULL,
  status loan_status NOT NULL DEFAULT 'unpaid',
  due_date timestamp NOT NULL
);

CREATE TABLE public.payments (
  id int PRIMARY KEY NOT NULL,
  app_id varchar(255) NOT NULL,
  created_on timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  modified_on timestamp DEFAULT NULL,
  deleted_on timestamp DEFAULT NULL,
  member_id int NOT NULL,
  member_name varchar(255) NOT NULL,
  member_member_no varchar(255) NOT NULL,
  date timestamp NOT NULL,
  type payment_type NOT NULL,
  deposit_id int DEFAULT NULL,
  loan_id int DEFAULT NULL,
  amount decimal(18,2) NOT NULL,
  method payment_method NOT NULL
);

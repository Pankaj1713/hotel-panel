import React from "react";
import classNames from "classnames";
import {
  Input,
  Button,
  Tag,
  Notification,
  toast,
  FormContainer,
} from "components/ui";
import FormDesription from "./FormDesription";
import FormRow from "./FormRow";
import { Field, Form, Formik } from "formik";
import isLastChild from "utils/isLastChild";
import {
  HiOutlineDesktopComputer,
  HiOutlineDeviceMobile,
  HiOutlineDeviceTablet,
} from "react-icons/hi";
import dayjs from "dayjs";
import * as Yup from "yup";
import { useSelector } from "react-redux";
import { putApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import { useNavigate } from "react-router-dom";

const LoginHistoryIcon = ({ type }) => {
  switch (type) {
    case "Desktop":
      return <HiOutlineDesktopComputer />;
    case "Mobile":
      return <HiOutlineDeviceMobile />;
    case "Tablet":
      return <HiOutlineDeviceTablet />;
    default:
      return <HiOutlineDesktopComputer />;
  }
};

const validationSchema = Yup.object().shape({
  password: Yup.string().required("Password Required"),
  newPassword: Yup.string()
    .required("Enter your new password")
    .min(6, "Too Short!")
    .matches(
      /^[A-Za-z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]*$/,
      "Password can include letters, numbers, and special characters"
    ),
  confirmNewPassword: Yup.string()
    .required("Please confirm your new password")
    .oneOf([Yup.ref("newPassword"), null], "Passwords do not match"),
});

const Password = () => {
  const navigate = useNavigate();
  const onFormSubmit = (values, setSubmitting, resetForm) => {
    const payload = {
      oldPassword: values?.password,
      newPassword: values?.confirmNewPassword,
    };
    putApi(APIS.CHANGE_PASSWORD, payload)
      .then(() => {
        toast.push(
          <Notification type="success">Password Updated!</Notification>
        );
      })
      .finally(() => {
        setSubmitting(false);
        resetForm();
        navigate(`/app/account/settings/password`);
      });
  };

  return (
    <>
      <Formik
        initialValues={{
          password: "",
          newPassword: "",
          confirmNewPassword: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm, setSubmitting }) => {
          setSubmitting(true);
          setTimeout(() => {
            onFormSubmit(values, setSubmitting, resetForm);
          }, 1000);
          //   resetForm();
        }}
      >
        {({ values, touched, errors, isSubmitting, resetForm }) => {
          const validatorProps = { touched, errors };
          return (
            <Form>
              <FormContainer>
                <FormDesription
                  title="Password"
                  desc="Enter your current & new password to reset your password"
                />
                <FormRow
                  name="password"
                  label="Current Password"
                  {...validatorProps}
                >
                  <Field
                    type="password"
                    autoComplete="off"
                    name="password"
                    placeholder="Current Password"
                    component={Input}
                  />
                </FormRow>
                <FormRow
                  name="newPassword"
                  label="New Password"
                  {...validatorProps}
                >
                  <Field
                    type="password"
                    autoComplete="off"
                    name="newPassword"
                    placeholder="New Password"
                    component={Input}
                  />
                </FormRow>
                <FormRow
                  name="confirmNewPassword"
                  label="Confirm Password"
                  {...validatorProps}
                >
                  <Field
                    type="password"
                    autoComplete="off"
                    name="confirmNewPassword"
                    placeholder="Confirm Password"
                    component={Input}
                  />
                </FormRow>
                <div className="mt-4 ltr:text-right">
                  <Button
                    className="ltr:mr-2 rtl:ml-2"
                    type="button"
                    onClick={resetForm}
                  >
                    Reset
                  </Button>
                  <Button variant="solid" loading={isSubmitting} type="submit">
                    {isSubmitting ? "Updating" : "Update Password"}
                  </Button>
                </div>
              </FormContainer>
            </Form>
          );
        }}
      </Formik>
    </>
  );
};

export default Password;

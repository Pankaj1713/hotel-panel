import React, { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import {
  FormItem,
  FormContainer,
  Input,
  Button,
  Spinner,
  toast,
  Notification,
} from "components/ui";
import { postApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import BannerImage from "components/custom/banner";
import { uploadToS3 } from "utils/uploadToS3";

const validationSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  logo: Yup.mixed().test("logo-required", "Logo is required", function (value) {
    const isEdit = this.options.context?.edit;
    if (isEdit) return true;
    return value !== null && value !== undefined;
  }),
});

const initialValues = {
  name: "",
  logo: null,
};

const AddCategory = ({ onClose, onSuccess, initialData, handleEdit, edit }) => {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values, { resetForm }) => {
    try {
      setSubmitting(true);

      let logoUrl = "";
      if (values.logo && typeof values.logo !== "string") {
        const data = await uploadToS3(values.logo);
        logoUrl = data.fileUrl;
      }

      const payload = {
        name: values.name,
        logo: logoUrl || "",
      };
      await postApi(APIS.UPLOAD_CATEGORY, payload);
      toast.push(<Notification type="success">Category added!</Notification>);
      onSuccess();
      resetForm();
      onClose();
    } catch (err) {
      toast.error("Something went wrong!");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={edit ? initialData : initialValues}
      validationSchema={validationSchema}
      onSubmit={edit ? handleEdit : handleSubmit}
    >
      {({ values, setFieldValue, errors, touched, isSubmitting }) => {
        return (
          <Form>
            <FormContainer>
              <FormItem
                label="Name"
                invalid={!!errors.name && touched.name}
                errorMessage={errors.name}
              >
                <Input
                  name="name"
                  value={values.name}
                  onChange={(e) => setFieldValue("name", e.target.value)}
                />
              </FormItem>

              <FormItem
                label="Upload Logo"
                invalid={errors.logo && touched.logo}
                errorMessage={errors.logo}
              >
                <BannerImage
                  touched={touched}
                  errors={errors}
                  values={values}
                  setFieldValue={setFieldValue}
                  logo={values.logo}
                />
              </FormItem>

              <FormItem>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="plain" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="solid"
                    disabled={submitting}
                    icon={<Spinner className={!submitting && "hidden"} />}
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </Button>
                </div>
              </FormItem>
            </FormContainer>
          </Form>
        );
      }}
    </Formik>
  );
};

export default AddCategory;

import { AdaptableCard, StickyFooter } from "components/shared";
import { Button, FormContainer } from "components/ui";
import { Form, Formik } from "formik";
import React from "react";
import BasicFields from "./basicFields";
import * as Yup from "yup";
import { AiOutlineSave } from "react-icons/ai";

const genderOptions = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

const AddEditMovie = () => {
  const initialValues = {};
  const SignupSchema = Yup.object().shape({});
  const onSubmit = (values) => {
    console.log({ values });
  };
  return (
    <AdaptableCard>
      <Formik
        initialValues={initialValues}
        validationSchema={SignupSchema}
        onSubmit={onSubmit}
        enableReinitialize
      >
        {({ errors, touched, values, isSubmitting, setFieldValue }) => {
          return (
            <Form className="p-5">
              <FormContainer>
                <BasicFields
                  genderOptions={genderOptions}
                  isSubmitting={isSubmitting}
                  {...{ touched, errors, values, setFieldValue }}
                />
                <StickyFooter
                  className="-mx-8 px-8 flex items-center justify-between py-4"
                  stickyClass="border-t bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                >
                  <div className="md:flex items-center">
                    <Button
                      size="sm"
                      className="ltr:mr-3 rtl:ml-3"
                      type="button"
                    >
                      Discard
                    </Button>
                    <Button
                      size="sm"
                      variant="solid"
                      loading={isSubmitting}
                      icon={<AiOutlineSave />}
                      type="submit"
                      disabled={!values.agreeTerms || isSubmitting}
                    >
                      {isSubmitting ? "Submitting..." : "Submit"}
                    </Button>
                  </div>
                </StickyFooter>
              </FormContainer>
            </Form>
          );
        }}
      </Formik>
    </AdaptableCard>
  );
};

export default AddEditMovie;

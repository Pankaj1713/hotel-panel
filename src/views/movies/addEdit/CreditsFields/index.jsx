import { Button } from "components/ui";
import { FieldArray, Field, ErrorMessage } from "formik";
import React from "react";
import { FaPlusCircle, FaRegTrashAlt } from "react-icons/fa";

const CreditGroup = ({
  label,
  name,
  values,
  setFieldValue,
  errors,
  touched,
}) => {
  const fieldError = errors?.[name];
  const fieldTouched = touched?.[name];

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center">
        <label className="text-lg font-semibold">{label}</label>
        <Button
          size="sm"
          variant="solid"
          icon={<FaPlusCircle />}
          type="button"
          className="mt-4"
          onClick={() =>
            setFieldValue(name, [
              ...(values[name] || []),
              { firstName: "", lastName: "" },
            ])
          }
        >
          Add More
        </Button>
      </div>

      {/* ✅ Show array-level error */}
      {fieldError && typeof fieldError === "string" && fieldTouched && (
        <div className="text-red-500 text-sm mt-1">{fieldError}</div>
      )}

      <FieldArray name={name}>
        {() => {
          const items = values[name]?.length
            ? values[name]
            : [{ firstName: "", lastName: "" }]; // 👈 fallback to one blank entry

          return items.map((_, index) => (
            <div key={index} className="border rounded-md p-4 mt-4">
              {index > 0 && (
                <div className="flex justify-end">
                  <Button
                    size="sm"
                    variant="solid"
                    icon={<FaRegTrashAlt />}
                    type="button"
                    className="mb-2"
                    onClick={() => {
                      const updated = [...values[name]];
                      updated.splice(index, 1);
                      setFieldValue(name, updated);
                    }}
                  >
                    Remove
                  </Button>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Field
                    name={`${name}[${index}].firstName`}
                    placeholder="First Name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <ErrorMessage
                    name={`${name}[${index}].firstName`}
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <div>
                  <Field
                    name={`${name}[${index}].lastName`}
                    placeholder="Last Name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <ErrorMessage
                    name={`${name}[${index}].lastName`}
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>
              </div>
            </div>
          ));
        }}
      </FieldArray>
    </div>
  );
};

const CreditsFields = ({ values, setFieldValue, errors, touched }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Credits</h2>
      <CreditGroup
        label="Director"
        name="directors"
        values={values}
        setFieldValue={setFieldValue}
        errors={errors}
        touched={touched}
      />
      <CreditGroup
        label="Writer"
        name="writers"
        values={values}
        setFieldValue={setFieldValue}
        errors={errors}
        touched={touched}
      />
      <CreditGroup
        label="Producer"
        name="producers"
        values={values}
        setFieldValue={setFieldValue}
        errors={errors}
        touched={touched}
      />
      <CreditGroup
        label="Key Cast"
        name="keyCast"
        values={values}
        setFieldValue={setFieldValue}
        errors={errors}
        touched={touched}
      />
      <CreditGroup
        label="Other Credits"
        name="otherCredits"
        values={values}
        setFieldValue={setFieldValue}
        errors={errors}
        touched={touched}
      />
      <CreditGroup
        label="Raw Credits"
        name="rawCredits"
        values={values}
        setFieldValue={setFieldValue}
        errors={errors}
        touched={touched}
      />
    </div>
  );
};

export default CreditsFields;

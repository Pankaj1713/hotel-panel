import React from "react";
import {
  Button,
  Dialog,
  FormContainer,
  FormItem,
  Notification,
  toast,
  Select,
} from "components/ui";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { Input } from "components/ui";
import { putApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import Checkbox from "components/ui/Checkbox";

const resolutionOptions = [
  { label: "360p", value: "360p" },
  { label: "480p", value: "480p" },
  { label: "720p", value: "720p" },
  { label: "1080p", value: "1080p" },
  { label: "1440p", value: "1440p" },
  { label: "2160p", value: "2160p" },
];

const SubscriptionSchema = Yup.object().shape({
  amount: Yup.number().required("Amount is required"),
  description: Yup.string().required("Description is required"),
  addsIncluded: Yup.boolean().required("Required"),
  resolution: Yup.array().min(1, "At least one resolution is required"),
});

const SubscriptionModal = ({
  isOpen,
  onClose,
  data,
  fetchSubscriptions,
  handleSubscription,
}) => {
  const initialValues = {
    amount: "",
    description: "",
    addsIncluded: false,
    resolution: [],
  };

  const handleEditSubscription = async (values) => {
    try {
      const params = {
        subscriptionId: data._id,
        amount: Number(values.amount),
        description: values.description,
        addsIncluded: values.addsIncluded,
        resolution: values.resolution,
      };
      await putApi(APIS.EDIT_SUBSCRIPTION, params);
      toast.push(
        <Notification type="success">Updated Successfully</Notification>
      );
      onClose();
      fetchSubscriptions();
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title={`${data ? "Edit" : "Add"} Subscription`}
      closable={false}
    >
      <Formik
        initialValues={
          data
            ? {
                amount: data.amount || "",
                description: data.description || "",
                addsIncluded: data.addsIncluded || false,
                resolution: data.resolution || [],
              }
            : initialValues
        }
        validationSchema={SubscriptionSchema}
        onSubmit={data ? handleEditSubscription : handleSubscription}
      >
        {({ touched, errors, isSubmitting, values, setFieldValue }) => {
          return (
            <Form>
              <FormContainer>
                <FormItem
                  label="Amount"
                  invalid={errors.amount && touched.amount}
                  errorMessage={errors.amount}
                >
                  <Field
                    type="number"
                    autoComplete="off"
                    name="amount"
                    placeholder="Amount"
                    component={Input}
                  />
                </FormItem>

                <FormItem
                  label="Description"
                  invalid={errors.description && touched.description}
                  errorMessage={errors.description}
                >
                  <Field
                    as="textarea"
                    name="description"
                    placeholder="Description"
                    className="input w-full min-h-[100px]"
                  />
                </FormItem>

                <FormItem
                  label="Include Ads"
                  invalid={errors.addsIncluded && touched.addsIncluded}
                  errorMessage={errors.addsIncluded}
                >
                  <Checkbox
                    checked={values.addsIncluded}
                    onChange={(val) => setFieldValue("addsIncluded", val)}
                  >
                    Ads Included
                  </Checkbox>
                </FormItem>

                {/* <FormItem
                  label="Resolution"
                  invalid={errors.resolution && touched.resolution}
                  errorMessage={errors.resolution}
                >
                  <Select
                    isMulti
                    options={resolutionOptions}
                    value={resolutionOptions.filter((opt) =>
                      values.resolution.includes(opt.value)
                    )}
                    onChange={(selected) =>
                      setFieldValue(
                        "resolution",
                        selected.map((opt) => opt.value)
                      )
                    }
                  />
                </FormItem> */}
                <FormItem
                  label="Resolution"
                  invalid={errors.resolution && touched.resolution}
                  errorMessage={errors.resolution}
                >
                  <Field
                    name="resolution"
                    component={Select}
                    placeholder="Resolution"
                    isMulti
                    options={resolutionOptions}
                    value={resolutionOptions.filter((opt) =>
                      values.resolution.includes(opt.value)
                    )}
                    onChange={(selected) =>
                      setFieldValue(
                        "resolution",
                        selected.map((opt) => opt.value)
                      )
                    }
                  />
                </FormItem>
              </FormContainer>

              <div className="flex justify-end gap-2 mt-6">
                <Button variant="default" onClick={onClose}>
                  Cancel
                </Button>
                <Button variant="solid" type="submit" disabled={isSubmitting}>
                  {isSubmitting
                    ? data
                      ? "Updating..."
                      : "Submitting..."
                    : data
                    ? "Update"
                    : "Submit"}
                </Button>
              </div>
            </Form>
          );
        }}
      </Formik>
    </Dialog>
  );
};

export default SubscriptionModal;

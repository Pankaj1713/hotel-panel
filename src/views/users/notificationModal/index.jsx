import React from "react";
import {
  Button,
  Dialog,
  FormContainer,
  FormItem,
  Input,
  Select,
} from "components/ui";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { notificationOptions } from "utils/utils";

const NotificationSchema = Yup.object().shape({
  type: Yup.string().required("Notification type is required"),
  title: Yup.string().required("Title is required"),
  message: Yup.string().required("Message is required"),
});

const NotificationModal = ({ isOpen, onClose, handleNotification }) => {
  const initialValues = {
    type: "",
    title: "",
    message: "",
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Send Notification"
      closable={false}
    >
      <Formik
        initialValues={initialValues}
        validationSchema={NotificationSchema}
        onSubmit={handleNotification}
      >
        {({ touched, errors, isSubmitting, setFieldValue, values }) => (
          <Form>
            <FormContainer>
              <FormItem
                label="Select Notification Type"
                invalid={errors.type && touched.type}
                errorMessage={errors.type}
              >
                <Field
                  name="type"
                  component={Select}
                  options={notificationOptions}
                  placeholder="Select type"
                  value={
                    notificationOptions.find(
                      (opt) => opt.value === values.type
                    ) || null
                  }
                  onChange={(option) => setFieldValue("type", option?.value)}
                />
              </FormItem>

              <FormItem
                label="Title"
                invalid={errors.title && touched.title}
                errorMessage={errors.title}
              >
                <Field
                  type="text"
                  name="title"
                  placeholder="Notification title"
                  component={Input}
                />
              </FormItem>
              <FormItem
                label="Message"
                invalid={errors.message && touched.message}
                errorMessage={errors.message}
              >
                <Field
                  as="textarea"
                  name="message"
                  placeholder="Notification message"
                  className="input w-full min-h-[100px]"
                />
              </FormItem>
            </FormContainer>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="default" onClick={onClose}>
                Cancel
              </Button>
              <Button variant="solid" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send"}
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </Dialog>
  );
};

export default NotificationModal;

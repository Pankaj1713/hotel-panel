import React, { useEffect, useState } from "react";
import { Loading } from "components/shared";
import ProjectDashboardHeader from "./components/salesDashboardHeader";
import { getApi, putApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import {
  Button,
  DatePicker,
  Dialog,
  FormContainer,
  FormItem,
  Input,
  Notification,
  toast,
} from "components/ui";
import moment from "moment";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { RiAdvertisementFill } from "react-icons/ri";

const AdAmountSchema = Yup.object().shape({
  amount: Yup.number().required("Amount is required").min(0, "Must be >= 0"),
});

const ProjectDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [myTasksData, setMyTasksData] = useState(null);
  const [revenueData, setRevenueData] = useState(null);
  const [monthDate, setMonthDate] = useState(new Date());
  const [isAdModalOpen, setIsAdModalOpen] = useState(false);

  useEffect(() => {
    getData();
  }, [monthDate]);

  const getData = async () => {
    setLoading(true);
    try {
      const month = moment(monthDate).format("YYYY-MM");

      const [dashboardRes, revenueRes] = await Promise.all([
        getApi(APIS.GET_DASHBOARD_DETAILS),
        getApi(`${APIS.GET_REVENUE}?month=${month}`),
      ]);

      setMyTasksData(dashboardRes?.data);
      setRevenueData(revenueRes?.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdSubmit = async (values, { setSubmitting }) => {
    const month = moment(monthDate).format("YYYY-MM");
    try {
      const payload = {
        month: month,
        amount: values.amount,
      };

      await putApi(APIS.SET_ADVERTISE_AMOUNT, payload);
      toast.push(
        <Notification type="success">Ad Amount Set Successfully</Notification>
      );
      setIsAdModalOpen(false);
      getData();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };
  const adAmount = revenueData?.[0]?.advertisement || 0;

  return (
    <div className="flex flex-col h-full">
      <Loading loading={loading}>
        <div className="flex justify-between mb-4">
          <div>
            <DatePicker
              value={monthDate}
              onChange={(date) => setMonthDate(date)}
              dateFormat="MMMM yyyy"
              showMonthYearPicker
              maxDate={new Date()}
              placeholderText="Select Month"
            />
          </div>
          <Button
            size="md"
            variant="solid"
            onClick={() => setIsAdModalOpen(true)}
            icon={<RiAdvertisementFill />}
          >
            Set Advertisement Price
          </Button>
        </div>
        <ProjectDashboardHeader
          dashboardData={myTasksData}
          revenueData={revenueData}
        />

        <Dialog
          isOpen={isAdModalOpen}
          onClose={() => setIsAdModalOpen(false)}
          title="Add Advertisement Amount"
          closable={false}
        >
          <Formik
            initialValues={{ amount: adAmount }}
            validationSchema={AdAmountSchema}
            onSubmit={handleAdSubmit}
          >
            {({ errors, touched, isSubmitting }) => (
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
                      placeholder="Enter Ad Amount"
                      component={Input}
                    />
                  </FormItem>
                </FormContainer>

                <div className="flex justify-end gap-2 mt-6">
                  <Button
                    variant="default"
                    onClick={() => setIsAdModalOpen(false)}
                    type="button"
                  >
                    Cancel
                  </Button>
                  <Button variant="solid" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </Dialog>
      </Loading>
    </div>
  );
};

export default ProjectDashboard;

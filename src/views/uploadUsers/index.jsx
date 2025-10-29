import React, { useEffect, useState, useMemo } from "react";
import {
  Button,
  Notification,
  Spinner,
  toast,
  Checkbox,
  FormContainer,
  FormItem,
} from "components/ui";
import { AdaptableCard, DataTable } from "components/shared";
import { getApi, postApi, putApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import { HiOutlinePlusCircle } from "react-icons/hi";
import TableSearchBar from "components/ui/TableSearchBar";
import Modal from "react-modal";
import { Formik, Form } from "formik";
import * as Yup from "yup";

const CsvSchema = Yup.object().shape({
  file: Yup.mixed()
    .required("CSV file is required")
    .test("fileFormat", "Only CSV files are allowed", (value) =>
      value ? value.type === "text/csv" : false
    ),
});

const UserCsv = () => {
  const [loading, setLoading] = useState(true);
  const [subscriptions, setSubscriptions] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [search, setSearch] = useState("");
  const [drawer, setDrawer] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchSubscriptions();
  }, [page, limit, search]);

  const fetchSubscriptions = async () => {
    try {
      setLoading(true);
      setSubscriptions([]);
      const params = {
        page: page > 0 ? page - 1 : 0,
        limit,
        search,
      };
      const res = await getApi(APIS.GET_USER_CSV_LIST, params);
      setSubscriptions(res?.data || []);
      setTotalCount(res?.totalRecords || 0);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Handle single checkbox
  const handleCheckboxChange = (checked, id) => {
    setSelectedUsers((prev) =>
      checked ? [...prev, id] : prev.filter((i) => i !== id)
    );
  };

  const handleCsvUpload = async (values, { setSubmitting, resetForm }) => {
    try {
      const formData = new FormData();
      formData.append("file", values.file);
      await postApi(APIS.UPLOAD_USER_CSV, formData);
      toast.push(
        <Notification type="success">File uploaded successfully!</Notification>
      );
      setDrawer(false);
      resetForm();
      fetchSubscriptions();
    } catch (error) {
      console.error("Upload Error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  // ✅ Handle Accept button click
  const handleAcceptUsers = async () => {
    setSubmitting(true);
    try {
      const allChecked =
        subscriptions.length > 0 &&
        subscriptions.every((user) => selectedUsers.includes(user._id));
      const payload = {
        type: allChecked ? "all" : "selected",
      };

      if (!allChecked) {
        payload.userIds = selectedUsers;
      }
      await putApi(APIS.ACCEPT_USER_CSV, payload);

      toast.push(
        <Notification type="success">
          {payload.type === "all"
            ? "All users accepted successfully!"
            : "Selected users accepted successfully!"}
        </Notification>
      );

      // Reset selection
      setSelectedUsers([]);
      fetchSubscriptions();
    } catch (err) {
      console.error("Accept Error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  // ✅ Checkbox Column
  const checkboxColumn = {
    Header: () => {
      const allChecked =
        subscriptions.length > 0 &&
        subscriptions.every((user) => selectedUsers.includes(user._id));
      const partiallyChecked =
        subscriptions.some((user) => selectedUsers.includes(user._id)) &&
        !allChecked;

      return (
        <div className="flex items-center gap-2">
          <Checkbox
            checked={allChecked}
            indeterminate={partiallyChecked}
            onChange={(val) => {
              if (val) {
                const allIds = subscriptions.map((u) => u._id);
                console.log({ allIds });
                setSelectedUsers(allIds);
              } else {
                setSelectedUsers([]);
              }
            }}
          />
          <span className="text-sm font-medium">
            {selectedUsers.length > 0 ? "Select All" : "Select All"}
          </span>
        </div>
      );
    },
    accessor: "acceptUser",
    Cell: ({ row }) => {
      const user = row.original;
      const isChecked = selectedUsers.includes(user._id);
      return (
        <Checkbox
          checked={isChecked}
          onChange={(val) => handleCheckboxChange(val, user._id)}
        />
      );
    },
  };

  // ✅ Dynamic columns (excluding _id)
  const dynamicColumns = useMemo(() => {
    if (!subscriptions?.length) return [];
    const keys = Object.keys(subscriptions[0]).filter((key) => key !== "_id");
    return keys.map((key) => ({
      Header: key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
      accessor: key,
      Cell: ({ value }) => (
        <div className="truncate max-w-[250px]" title={value}>
          {typeof value === "string" && value.length > 100
            ? value.slice(0, 100) + "..."
            : value || "N/A"}
        </div>
      ),
    }));
  }, [subscriptions]);

  const columns = useMemo(
    () => [checkboxColumn, ...dynamicColumns],
    [dynamicColumns, selectedUsers]
  );

  return (
    <>
      {/* ====== Search + Buttons ====== */}
      <div className="flex flex-col md:flex-row md:justify-between gap-3 mb-4 items-center">
        <TableSearchBar
          onChange={(query) => {
            setSearch(query);
            setPage(0);
          }}
        />

        <div className="flex items-center gap-3">
          {selectedUsers.length > 0 && (
            <Button size="sm" variant="solid" onClick={handleAcceptUsers}>
              {submitting ? "Accepting..." : "Accept"}
            </Button>
          )}
          <Button
            size="sm"
            variant="solid"
            onClick={() => setDrawer(true)}
            icon={<HiOutlinePlusCircle />}
          >
            Upload User
          </Button>
        </div>
      </div>

      {/* ====== Table ====== */}
      <AdaptableCard className="h-full" bodyClass="h-full">
        <DataTable
          columns={columns}
          data={subscriptions}
          loading={loading}
          skeletonAvatarColumns={[1]}
          skeletonAvatarProps={{ width: 28, height: 28 }}
          pagingData={{
            pageIndex: page,
            pageSize: limit,
            total: totalCount,
          }}
          onPaginationChange={setPage}
          onSelectChange={setLimit}
        />
      </AdaptableCard>

      {/* ====== Upload CSV Modal ====== */}
      <Modal
        isOpen={drawer}
        onRequestClose={() => setDrawer(false)}
        contentLabel="Upload CSV"
        className="bg-white w-full max-w-md p-6 rounded-lg shadow-lg outline-none"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      >
        <h2 className="text-lg font-semibold mb-4">Upload CSV File</h2>

        <Formik
          initialValues={{ file: null }}
          validationSchema={CsvSchema}
          onSubmit={handleCsvUpload}
        >
          {({ setFieldValue, errors, touched, isSubmitting }) => (
            <Form>
              <FormContainer>
                <FormItem
                  label="Upload File"
                  invalid={!!errors.file && touched.file}
                  errorMessage={errors.file}
                >
                  <input
                    id="file"
                    name="file"
                    type="file"
                    accept=".csv"
                    onChange={(event) => {
                      setFieldValue(
                        "file",
                        event.currentTarget.files?.[0] || null
                      );
                    }}
                    className="block w-full border border-gray-300 rounded px-3 py-2"
                  />
                </FormItem>

                <FormItem>
                  <div className="flex justify-end gap-2">
                    <Button
                      type="button"
                      variant="plain"
                      onClick={() => setDrawer(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="solid"
                      disabled={isSubmitting}
                      icon={<Spinner className={!isSubmitting && "hidden"} />}
                    >
                      {isSubmitting ? "Uploading..." : "Upload"}
                    </Button>
                  </div>
                </FormItem>
              </FormContainer>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
};

export default UserCsv;

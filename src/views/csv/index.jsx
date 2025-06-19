import React, { useEffect, useMemo, useState } from "react";
import {
  Avatar,
  Button,
  FormContainer,
  FormItem,
  Notification,
  Spinner,
  toast,
} from "components/ui";
import { AdaptableCard, DataTable } from "components/shared";
import { getApi, postApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import { HiOutlineDownload, HiOutlinePlusCircle } from "react-icons/hi";
import TableSearchBar from "components/ui/TableSearchBar";
import Modal from "react-modal";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const CsvSchema = Yup.object().shape({
  file: Yup.mixed()
    .required("CSV file is required")
    .test("fileFormat", "Only CSV files are allowed", (value) =>
      value ? value.type === "text/csv" : false
    ),
});

const Csv = () => {
  const [loading, setLoading] = useState(true);
  const [subscriptions, setSubscriptions] = useState([]);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [search, setSearch] = useState("");
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    fetchSubscriptions();
  }, [page, limit, search]);

  const fetchSubscriptions = () => {
    setLoading(true);
    const params = {
      page: !!page ? page - 1 : 0,
      limit,
      status: "from_freeway",
    };

    if (search) {
      params.search = search;
    }

    getApi(APIS.UPLOADS, params)
      .then((res) => {
        setSubscriptions(res?.data || []);
        setTotalCount(res?.totalRecords || 0);
      })
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => setLoading(false));
  };

  const handleCsvUpload = async (values, { setSubmitting, resetForm }) => {
    try {
      const formData = new FormData();
      formData.append("file", values.file);

      const res = await postApi(APIS.UPLOAD_CSV, formData);
      toast.push(
        <Notification type="success">File uploaded successfully!</Notification>
      );
      setDrawer(false);
      resetForm();
      fetchSubscriptions();
    } catch (error) {
      console.error("Upload Error:", error);
      toast.error("Upload failed!");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/sampleCsv/sample.csv";
    link.download = "sample.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.push(<Notification type="success">Sample downloaded!</Notification>);
  };

  const columns = [
    {
      Header: "Movie Banner",
      accessor: "banner.url",
      Cell: ({ row }) => {
        return (
          <div className="flex items-center">
            <Avatar src={row?.original?.banner?.url} shape="circle" />
          </div>
        );
      },
    },
    {
      Header: "Submitter Name",
      accessor: "submitter.firstName",
      Cell: ({ row }) =>
        `${row.original.submitter?.firstName || ""} ${
          row.original.submitter?.lastName || ""
        }`,
    },
    {
      Header: "Project Title",
      accessor: "project.title",
      Cell: ({ value }) => `${value || "N/A"}`,
    },
    {
      Header: "Project Type",
      accessor: "project.projectType",
      Cell: ({ value }) => `${value || "N/A"}`,
    },
    {
      Header: "Film Type",
      accessor: "project.filmType",
      Cell: ({ row }) => {
        const filmType = row?.original?.filmType;
        return <div className="capitalize">{filmType || "N/A"}</div>;
      },
    },
  ];

  return (
    <>
      <div className="flex flex-col md:flex-row md:justify-between gap-3 md:gap-4 mb-4">
        <TableSearchBar
          onChange={(query) => {
            setSearch(query);
            setPage(0);
          }}
        />

        <div className="flex gap-3">
          <div className="mt-2 md:mt-0">
            <Button
              size="sm"
              variant="solid"
              icon={<HiOutlineDownload />}
              onClick={handleDownload}
            >
              Download Sample
            </Button>
          </div>
          <div className="mt-2 md:mt-0">
            <Button
              size="sm"
              variant="solid"
              onClick={() => setDrawer(true)}
              icon={<HiOutlinePlusCircle />}
            >
              Upload Csv
            </Button>
          </div>
        </div>
      </div>

      <AdaptableCard className="h-full" bodyClass="h-full">
        <DataTable
          columns={columns}
          data={subscriptions}
          loading={loading}
          skeletonAvatarColumns={[1]}
          skeletonAvatarProps={{ width: 28, height: 28 }}
          pagingData={{ pageIndex: page, pageSize: limit, total: totalCount }}
          onPaginationChange={setPage}
          onSelectChange={setLimit}
        />
      </AdaptableCard>

      <Modal
        isOpen={drawer}
        onRequestClose={() => setDrawer(false)}
        contentLabel="Upload CSV"
        className="bg-white w-full max-w-md p-6 rounded-lg shadow-lg outline-none transition-all"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      >
        <h2 className="text-lg font-semibold mb-4">Upload CSV File</h2>

        <Formik
          initialValues={{ file: null }}
          validationSchema={CsvSchema}
          onSubmit={handleCsvUpload}
        >
          {({ setFieldValue, values, errors, touched, isSubmitting }) => (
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

export default Csv;

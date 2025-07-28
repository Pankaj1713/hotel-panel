import React, { useEffect, useState } from "react";
import { Button, Dialog, Notification, Tooltip, toast } from "components/ui";
import { AdaptableCard, DataTable } from "components/shared";
import { deleteApi, getApi, postApi, putApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import SubscriptionModal from "./addEdit/SubscriptionModal";
import { HiOutlinePencil, HiOutlinePlusCircle } from "react-icons/hi";

const statusColor = {
  false: "bg-red-500",
  true: "bg-emerald-500",
};

const Subscriptions = () => {
  const [loading, setLoading] = useState(true);
  const [subscriptions, setSubscriptions] = useState([]);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [refresh, setRefresh] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedSubscriptionId, setSelectedSubscriptionId] = useState(null);

  useEffect(() => {
    fetchSubscriptions();
  }, [page, limit, refresh]);

  const fetchSubscriptions = () => {
    setLoading(true);
    const params = { page: !!page ? page - 1 : 0, limit };

    getApi(APIS.SUBSCRIPTIONS, params)
      .then((res) => {
        setSubscriptions(res?.data || []);
        setTotalCount(res?.totalRecords || 0);
      })
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => setLoading(false));
  };

  const handleDelete = async (id) => {
    try {
      const url = `${APIS.DELETE_SUBSCRIPTION}?_id=${id}`;
      await deleteApi(url);
      setShowDeleteModal(false);
      setSelectedSubscriptionId(null);
      toast.push(
        <Notification type="success">Deleted Successfully</Notification>
      );
      setRefresh((prev) => !prev);
    } catch (error) {
      console.error("Delete Error:", error);
    }
  };

  const columns = [
    {
      Header: "Actions",
      accessor: "actions",
      Cell: ({ row }) => (
        <div className="flex items-center gap-3 text-lg">
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setSelectedSubscription(row.original);
                setShowModal(true);
              }}
              icon={<HiOutlinePencil />}
            >
              Edit
            </Button>
          </div>
        </div>
      ),
    },

    {
      Header: "Name",
      accessor: "name",
      Cell: ({ row }) => {
        const name = row?.original?.name;
        return <div className="capitalize">{name}</div>;
      },
    },
    {
      Header: "Amount (₹)",
      accessor: "amount",
      Cell: ({ value }) => `₹${value}`,
    },
    {
      Header: "Type",
      accessor: "type",
      Cell: ({ value }) => value.charAt(0).toUpperCase() + value.slice(1),
    },
    {
      Header: "Duration (Months)",
      accessor: "duration",
    },
    {
      Header: "Features",
      accessor: "features",
      Cell: ({ row }) => {
        const features = row.original.features;
        return <div>{features.join(", ")}</div>;
      },
    },
    {
      Header: "Resolutions",
      accessor: "resolutions",
      Cell: ({ row }) => {
        const resolutions = row.original.resolution;
        return <div>{resolutions.join(", ")}</div>;
      },
    },
  ];

  const handleSubscription = async (data) => {
    const params = {
      ...data,
      unlimited: data.swipes > 0 ? false : true,
    };
    try {
      await postApi(APIS.CREATE_SUBSCRIPTIONS, params);
      setShowModal(false);
      setSelectedSubscription(null);
      toast.push(
        <Notification type="success">Added Successfully</Notification>
      );
      setRefresh((prev) => !prev);
    } catch (error) {
      console.error("Add Error:", error);
    }
  };

  return (
    <>
      <div className="flex md:items-center justify-between gap-3 pb-4">
        <div className="text-xl font-semibold">Subscriptions</div>
        {/* <Button
          variant="solid"
          size="sm"
          onClick={() => setShowModal(true)}
          icon={<HiOutlinePlusCircle />}
        >
          Add Subscription
        </Button> */}
      </div>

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

      {showDeleteModal && (
        <Dialog
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={() => handleDelete(selectedSubscriptionId)}
          title="Delete Subscription"
          confirmButtonText="Delete"
          confirmButtonColor="red"
        >
          Are you sure you want to delete this subscription?
        </Dialog>
      )}

      {showModal && (
        <SubscriptionModal
          isOpen={showModal}
          onClose={() => {
            setShowModal(false);
            setSelectedSubscription(null);
          }}
          data={selectedSubscription}
          fetchSubscriptions={fetchSubscriptions}
          handleSubscription={handleSubscription}
        />
      )}
    </>
  );
};

export default Subscriptions;

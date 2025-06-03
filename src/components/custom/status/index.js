import React, { useState } from "react";
import { Button, Dialog, Notification, toast } from "components/ui";
import { HiOutlineLockOpen, HiOutlineLockClosed } from "react-icons/hi";
import { APIS } from "constants/api.constant";
import appConfig from "configs/app.config";
import { useSelector } from "react-redux";

const StatusDialogBox = ({
  name = "User",
  setRefresh,
  id,
  blockStatusEnum,
  status,
}) => {
  const [dialogIsOpen, setIsOpen] = useState(false);
  const { token } = useSelector((state) => state.auth.session);

  const handleDialogOpen = () => setIsOpen(true);
  const handleDialogClose = () => setIsOpen(false);

  const handleStatusChange = async () => {
    const url = `${appConfig.apiBaseUrl}${APIS.STATUS_DATA}/${blockStatusEnum}/${id}`;

    try {
      const res = await fetch(url, {
        method: "DELETE",
        headers: {
          token: `Bearer ${token}`,
        },
      });

      const result = await res.json();

      if (res.ok) {
        toast.push(
          <Notification type="success">
            {name} status changed successfully!
          </Notification>
        );
        setRefresh((prev) => !prev);
      } else {
        toast.push(
          <Notification type="danger">
            Failed to change status: {result.message || "Unknown error"}
          </Notification>
        );
      }
    } catch (error) {
      toast.push(
        <Notification type="danger">
          Error changing status: {error.message}
        </Notification>
      );
    } finally {
      setIsOpen(false);
    }
  };

  return (
    <div>
      {status === 1 ? (
        <HiOutlineLockOpen
          onClick={handleDialogOpen}
          className="text-green-600 cursor-pointer"
          size={20}
        />
      ) : (
        <HiOutlineLockClosed
          onClick={handleDialogOpen}
          className="text-red-600 cursor-pointer"
          size={20}
        />
      )}

      <Dialog
        isOpen={dialogIsOpen}
        onClose={handleDialogClose}
        width={400}
        closable={true}
        contentClassName="p-6"
      >
        <h5 className="mb-4 font-semibold text-lg">
          Change active status of {name}
        </h5>
        <p>
          Are you sure you want to change the status of this{" "}
          {name?.toLowerCase()}?
        </p>
        <div className="text-right mt-6 space-x-2">
          <Button variant="plain" size="sm" onClick={handleDialogClose}>
            No
          </Button>
          <Button
            variant="twoTone"
            color="red-600"
            size="sm"
            onClick={handleStatusChange}
          >
            Yes, change
          </Button>
        </div>
      </Dialog>
    </div>
  );
};

export default StatusDialogBox;

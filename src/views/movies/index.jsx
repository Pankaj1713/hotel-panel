import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Avatar,
  Button,
  Checkbox,
  Notification,
  Select,
  toast,
} from "components/ui";
import { AdaptableCard, DataTable } from "components/shared";
import { getApi, putApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import { HiOutlinePencil, HiOutlinePlusCircle } from "react-icons/hi";
import TableSearchBar from "components/ui/TableSearchBar";
import { statusOptions } from "views/account/KycForm/constants";
import Modal from "react-modal";
import { useNavigate } from "react-router-dom";
import Hls from "hls.js";

const Movies = () => {
  const [loading, setLoading] = useState(true);
  const [subscriptions, setSubscriptions] = useState([]);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState(statusOptions[0].value);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [nextStatus, setNextStatus] = useState("");
  const [videoSrc, setVideoSrc] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const navigate = useNavigate();
  const videoRef = useRef(null);

  useEffect(() => {
    let hls;

    if (videoSrc && videoRef.current) {
      const video = videoRef.current;

      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = videoSrc;
      } else if (Hls.isSupported()) {
        hls = new Hls();
        hls.loadSource(videoSrc);
        hls.attachMedia(video);

        hls.on(Hls.Events.ERROR, (event, data) => {
          console.error("HLS.js error:", data);
        });
      } else {
        console.error("HLS not supported in this browser.");
      }

      video.play().catch((err) => console.error("Video play error:", err));
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [videoSrc]);

  useEffect(() => {
    const handleFullScreenChange = () => {
      const isFullScreen =
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.mozFullScreenElement ||
        document.msFullscreenElement;

      // If exited fullscreen, clear the video
      if (!isFullScreen) {
        setVideoSrc(null);
      }
    };

    document.addEventListener("fullscreenchange", handleFullScreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullScreenChange);
    document.addEventListener("mozfullscreenchange", handleFullScreenChange);
    document.addEventListener("MSFullscreenChange", handleFullScreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullScreenChange);
      document.removeEventListener(
        "webkitfullscreenchange",
        handleFullScreenChange
      );
      document.removeEventListener(
        "mozfullscreenchange",
        handleFullScreenChange
      );
      document.removeEventListener(
        "MSFullscreenChange",
        handleFullScreenChange
      );
    };
  }, []);

  const handlePlayFullScreen = (src) => {
    setVideoSrc(src);

    setTimeout(() => {
      if (videoRef.current) {
        const videoElement = videoRef.current;
        if (videoElement.requestFullscreen) {
          videoElement.requestFullscreen();
        } else if (videoElement.webkitRequestFullscreen) {
          videoElement.webkitRequestFullscreen();
        } else if (videoElement.mozRequestFullScreen) {
          videoElement.mozRequestFullScreen();
        } else if (videoElement.msRequestFullscreen) {
          videoElement.msRequestFullscreen();
        }

        videoElement.play().catch((e) => {
          console.error("Video play error:", e);
        });
      }
    }, 100);
  };

  useEffect(() => {
    fetchSubscriptions();
  }, [page, limit, search, status]);

  const fetchSubscriptions = async () => {
    try {
      setLoading(true);
      const params = { page: !!page ? page - 1 : 0, limit };

      if (status) params.status = status;
      if (search) params.search = search;

      const res = await getApi(APIS.UPLOADS, params);
      setSubscriptions(res?.data || []);
      setTotalCount(res?.totalRecords || 0);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (movieId, newStatus) => {
    setModalLoading(true);
    const payload = { _id: movieId, status: newStatus };
    try {
      await putApi(`${APIS.UPLOAD_STATUS}`, payload);
      setIsModalOpen(false);
      await fetchSubscriptions();
    } catch (error) {
      console.error("Status update error:", error);
    } finally {
      setModalLoading(false);
    }
  };

  const columns = useMemo(() => {
    let data = [
      {
        Header: "Edit Movie",
        accessor: "editMovie",
        Cell: ({ row }) => {
          const user = row.original;
          return (
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => navigate(`/app/movies/${user._id}`)}
                icon={<HiOutlinePencil />}
              >
                Edit
              </Button>
            </div>
          );
        },
      },

      {
        Header: "Add to banner",
        accessor: "isBanner",
        Cell: ({ row }) => {
          const user = row.original;

          const handleCheckboxChange = async (checked) => {
            try {
              const urlWithQuery = `${
                APIS.UPDATE_UPLOADS
              }?_id=${encodeURIComponent(user._id)}`;

              // Send only isBanner in the request body
              const res = await putApi(urlWithQuery, {
                isBanner: checked,
              });

              if (res) {
                toast.push(
                  <Notification type="success">
                    Added successfully!
                  </Notification>
                );
                fetchSubscriptions();
              }
            } catch (error) {
              console.error(error);
            }
          };

          return (
            <label>
              <Checkbox
                name="isBanner"
                checked={!!user.isBanner}
                onChange={handleCheckboxChange}
              >
                Banner
              </Checkbox>
            </label>
          );
        },
      },

      {
        Header: "Movie Banner",
        accessor: "banner.url",
        Cell: ({ row }) => (
          <div className="flex items-center">
            <Avatar src={row.original.banner.url} shape="circle" />
          </div>
        ),
      },
      {
        Header: "Movie Poster",
        accessor: "poster.url",
        Cell: ({ row }) => (
          <div className="flex items-center">
            <Avatar src={row.original.poster.url} shape="circle" />
          </div>
        ),
      },
      {
        Header: "Play Movie",
        id: "playMovie",
        Cell: ({ row }) => {
          const movieUrl = row.original?.file?.url;

          if (!movieUrl) return "N/A";

          return (
            <Button
              size="sm"
              variant="solid"
              onClick={() => handlePlayFullScreen(movieUrl)}
            >
              Play Movie
            </Button>
          );
        },
      },
      {
        Header: "Play Behind the scene",
        id: "playbehindTheScene",
        Cell: ({ row }) => {
          const movieUrl = row.original?.behindTheScene?.url;

          if (!movieUrl) return "N/A";

          return (
            <Button
              size="sm"
              variant="solid"
              onClick={() => handlePlayFullScreen(movieUrl)}
            >
              Play BTS
            </Button>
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
      // {
      //   Header: "Project Type",
      //   accessor: "project.projectType",
      //   Cell: ({ value }) => `${value || "N/A"}`,
      // },
      // {
      //   Header: "Genre",
      //   accessor: "project.projectType",
      //   Cell: ({ value }) => `${value || "N/A"}`,
      // },
      {
        Header: "Actions",
        id: "statusActions",
        Cell: ({ row }) => {
          const currentStatus = row.original.status;
          const openModal = (statusType) => {
            setSelectedMovie(row.original);
            setNextStatus(statusType);
            setIsModalOpen(true);
          };
          return (
            <div className="flex gap-2">
              {currentStatus !== "approved" && (
                <Button
                  size="sm"
                  variant="solid"
                  className="bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => openModal("approved")}
                >
                  Approve
                </Button>
              )}
              {currentStatus !== "rejected" && (
                <Button
                  size="sm"
                  variant="solid"
                  className="bg-red-600 hover:bg-red-700 text-white"
                  onClick={() => openModal("rejected")}
                >
                  Reject
                </Button>
              )}
            </div>
          );
        },
      },
      {
        Header: "Status",
        accessor: "status",
        Cell: ({ value }) => {
          const getStatusClass = (status) => {
            switch (status?.toLowerCase()) {
              case "approved":
                return "bg-green-100 text-green-800";
              case "pending":
                return "bg-yellow-100 text-yellow-800";
              case "rejected":
                return "bg-red-100 text-red-800";
              default:
                return "bg-gray-100 text-gray-800";
            }
          };
          return (
            <span
              className={`capitalize px-3 py-2 rounded-full text-sm font-medium ${getStatusClass(
                value
              )}`}
            >
              {value || "N/A"}
            </span>
          );
        },
      },
    ];

    if (status !== "pending") {
      data = data.filter((item) => item.id !== "statusActions");
    }
    return data;
  }, [status]);

  return (
    <>
      <div className="flex flex-col md:flex-row  md:justify-between gap-3 md:gap-4 mb-4">
        <TableSearchBar
          onChange={(query) => {
            setSearch(query);
            setPage(0);
          }}
        />

        <div className="mt-2 md:mt-0">
          <Select
            options={statusOptions}
            placeholder="Select Status"
            value={
              status ? statusOptions.find((opt) => opt.value === status) : null
            }
            onChange={(option) => {
              setStatus(option ? option.value : "");
              setPage(0);
            }}
            style={{
              control: (base) => ({
                ...base,
                width: "150px",
                height: "36px !important",
                minHeight: "36px !important",
              }),
            }}
          />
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
      {isModalOpen && selectedMovie && (
        <Modal
          isOpen={isModalOpen}
          onRequestClose={() => setIsModalOpen(false)}
          contentLabel="Confirm Status Change"
          className="bg-white p-6 rounded-lg shadow-lg max-w-md mx-auto mt-40 outline-none"
          overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center"
        >
          <h2 className="text-xl font-semibold mb-4">
            Confirm {nextStatus === "approved" ? "Approval" : "Rejection"}
          </h2>
          <p className="mb-6">
            Are you sure you want to <strong>{nextStatus}</strong> the movie{" "}
            <strong>{selectedMovie?.project?.title || "Untitled"}</strong>?
          </p>
          <div className="flex justify-end gap-4">
            <Button
              variant="solid"
              className={`${
                nextStatus === "approved"
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-red-600 hover:bg-red-700"
              } text-white`}
              onClick={() => {
                handleStatusChange(selectedMovie._id, nextStatus);
              }}
            >
              {modalLoading ? "Confirming..." : "Confirm"}
            </Button>
            <Button variant="plain" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </Modal>
      )}
      {videoSrc && (
        <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center">
          <video
            ref={videoRef}
            controls
            autoPlay
            className="w-full h-full object-contain"
          />
          <button
            className="absolute top-4 right-4 text-white bg-black bg-opacity-60 rounded-full p-2"
            onClick={() => {
              if (document.fullscreenElement) {
                document.exitFullscreen();
              }
              setVideoSrc(null);
            }}
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
};

export default Movies;

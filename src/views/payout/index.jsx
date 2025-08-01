import React, { useEffect, useState } from "react";
import { DatePicker } from "components/ui";
import { AdaptableCard, DataTable } from "components/shared";
import { getApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import moment from "moment/moment";

const Payout = () => {
  const [payouts, setPayouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [totalCount, setTotalCount] = useState(0);

  const [monthDate, setMonthDate] = useState(new Date());

  useEffect(() => {
    fetchPayouts();
  }, [page, limit, monthDate]);

  const fetchPayouts = async () => {
    setLoading(true);
    const month = moment(monthDate).format("YYYY-MM");

    const params = {
      page: !!page ? page - 1 : 0,
      limit,
      month,
    };

    try {
      const res = await getApi(APIS.PAYOUT, params);

      const flatPayouts = res.flatMap((monthItem) =>
        (monthItem.payouts || []).map((entry) => ({
          ...entry,
          month: monthItem.month,
          totalRevenue: monthItem.totalRevenue,
          filmmakerFund: monthItem.filmmakerFund,
          handlingFee: monthItem.handlingFee,
          distributableFund: monthItem.distributableFund,
        }))
      );

      setPayouts(flatPayouts);
      setTotalCount(flatPayouts.length);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      Header: "Month",
      accessor: "month",
    },
    {
      Header: "Movie Title",
      accessor: "movieTitle",
    },
    {
      Header: "Watch Time (min)",
      accessor: "rawWatchTime",
    },
    {
      Header: "Net Payout (£)",
      accessor: "netPayout",
      Cell: ({ value }) => `€ ${value}`,
    },
  ];

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4">
        <div className="text-xl font-semibold">Payouts</div>

        <div className="mb-2">
          <DatePicker
            value={monthDate}
            onChange={(date) => setMonthDate(date)}
            dateFormat="MMMM yyyy"
            showMonthYearPicker
            maxDate={new Date()}
            placeholderText="Select Month"
          />
        </div>
      </div>

      <AdaptableCard className="h-full" bodyClass="h-full">
        <DataTable
          columns={columns}
          data={payouts}
          loading={loading}
          pagingData={{
            pageIndex: page,
            pageSize: limit,
            total: totalCount,
          }}
          onPaginationChange={setPage}
          onSelectChange={setLimit}
        />
      </AdaptableCard>
    </>
  );
};

export default Payout;

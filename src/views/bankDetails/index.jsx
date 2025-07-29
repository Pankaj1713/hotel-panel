import React, { useEffect, useState } from "react";
import { AdaptableCard, DataTable } from "components/shared";
import { getApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import TableSearchBar from "components/ui/TableSearchBar";

const BankDetails = () => {
  const [bankPayouts, setBankPayouts] = useState([]);
  const [bankLoading, setBankLoading] = useState(true);
  const [bankPage, setBankPage] = useState(0);
  const [bankLimit, setBankLimit] = useState(10);
  const [bankTotalCount, setBankTotalCount] = useState(0);
  const [bankSearch, setBankSearch] = useState("");

  useEffect(() => {
    fetchBankPayouts();
  }, [bankPage, bankLimit, bankSearch]);

  const fetchBankPayouts = async () => {
    setBankLoading(true);

    const params = {
      page: !!bankPage ? bankPage - 1 : 0,
      limit: bankLimit,
    };

    if (bankSearch) params.search = bankSearch;

    try {
      const res = await getApi(APIS.USERS_BANK_ACCOUNT, params);
      setBankPayouts(res?.data);
      setBankTotalCount(res.totalRecords);
    } catch (err) {
      console.error("Bank payout fetch error:", err);
    } finally {
      setBankLoading(false);
    }
  };

  const bankColumns = [
    {
      Header: "Account Holder",
      accessor: "account_holder_name",
    },
    {
      Header: "Bank Name",
      accessor: "bank_name",
    },
    {
      Header: "Country",
      accessor: "country",
      Cell: ({ value }) => value.toUpperCase(),
    },
    {
      Header: "Currency",
      accessor: "currency",
      Cell: ({ value }) => value.toUpperCase(),
    },
    {
      Header: "Routing Number",
      accessor: "routing_number",
    },
  ];

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4">
        <TableSearchBar
          onChange={(query) => {
            setBankSearch(query);
            setBankPage(0);
          }}
        />
      </div>

      <AdaptableCard className="h-full" bodyClass="h-full">
        <DataTable
          columns={bankColumns}
          data={bankPayouts}
          loading={bankLoading}
          pagingData={{
            pageIndex: bankPage,
            pageSize: bankLimit,
            total: bankTotalCount,
          }}
          onPaginationChange={setBankPage}
          onSelectChange={setBankLimit}
        />
      </AdaptableCard>
    </>
  );
};

export default BankDetails;

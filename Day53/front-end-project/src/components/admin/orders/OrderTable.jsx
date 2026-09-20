import { DataGrid } from "@mui/x-data-grid";
import tableColumns from "../../helper/tableColumns";
import useOrderPagination from "../../../hooks/useOrderPagination";

const OrderTable = ({ adminOrders, pagination }) => {


  const { paginationModel, handlePaginationChange, handleSortModelChange } =
    useOrderPagination();

  const handleEdit = (order) => {
    console.log("Edit order:", order);
  };

  const rowCount = pagination?.totalElement ?? 0;

  const columns = tableColumns(handleEdit);

  const rows = adminOrders?.map((order) => ({
    ...order,
    id: order.orderId,
  }));

  console.log("URL pagination:", paginationModel);
  console.log("Redux pagination:", pagination);
  console.log("rowCount:", rowCount);

  return (
    <div className="w-full min-w-0">
      <h1 className="text-slate-800 text-3xl text-center font-bold pb-6">
        ALL ORDERS
      </h1>

      <DataGrid
        className="bg-white shadow-md rounded-lg"
        paginationMode="server"
        sortingMode="server"
        rowCount={rowCount}
        paginationModel={{
          page: paginationModel.page,
          pageSize: paginationModel.pageSize,
        }}
        onPaginationModelChange={(model) => {
            console.log("DataGrid changed:", model);
            handlePaginationChange(model);
    }}
        sortModel={
          paginationModel.sortBy && paginationModel.sortOrder
            ? [
                {
                  field: paginationModel.sortBy,
                  sort: paginationModel.sortOrder,
                },
              ]
            : []
        }
        onSortModelChange={handleSortModelChange}
        rows={rows}
        columns={columns}
        autoHeight
        rowHeight={64}
        sx={{
          borderRadius: 2,
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: "#f8fafc",
            fontWeight: 700,
          },
          "& .MuiDataGrid-cell": {
            borderColor: "#e2e8f0",
          },
          "& .MuiDataGrid-row:hover": {
            backgroundColor: "#f8fafc",
          },
        }}
        pageSizeOptions={[5, 10, 25]}
        checkboxSelection
        disableRowSelectionOnClick
      />
    </div>
  );
};

export default OrderTable;

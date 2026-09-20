import { FaEdit } from 'react-icons/fa';

const tableColumns = (onEdit) => [
    {
        field: 'orderId',
        headerName: 'Order ID',
        minWidth: 110,
        flex: 0.8,
        sortable: false,
    },
    {
        field: 'email',
        headerName: 'Email',
        minWidth: 200,
        flex: 1.5,
    },
    {
        field: 'orderStatus',
        headerName: 'Status',
        minWidth: 130,
        flex: 1,
    },
    {
        field: 'orderDate',
        headerName: 'Date',
        minWidth: 140,
        flex: 1,
    },
    {
        field: 'totalAmount',
        headerName: 'Total Amount',
        minWidth: 150,
        flex: 1,
        align: 'center',
        headerAlign: 'center',
        renderCell: ({ value }) => Number(value || 0).toFixed(2),
    },
    {
        field: 'action',
        headerName: 'Action',
        minWidth: 120,
        flex: 0.8,
        align: 'center',
        headerAlign: 'center',
        sortable: false,
        renderCell: (params) => (
            <button
                type="button"
                onClick={() => onEdit?.(params.row)}
                className="mx-auto flex h-9 flex-row items-center gap-2 whitespace-nowrap rounded-md bg-blue-600 px-3 font-semibold text-white transition-colors hover:bg-blue-700"
            >
                <FaEdit />
                Edit
            </button>
        ),
    },
];

export default tableColumns;

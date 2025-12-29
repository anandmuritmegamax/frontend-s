import DataTable from "react-data-table-component";
import {
  useGetAgenciesAdminQuery,
  useUpdateAgencyStatusMutation,
} from "../../../redux/api/adminAgencyApi";
import toast from "react-hot-toast";

const AgencyList = () => {
  const { data, isLoading, refetch } = useGetAgenciesAdminQuery();
  const [updateStatus] = useUpdateAgencyStatusMutation();

  const changeStatus = async (id, status) => {
    await updateStatus({ id, status }).unwrap();
    toast.success("Status updated");
    refetch();
  };

  const columns = [
    { name: "Agency", selector: (r) => r.agencyName },
    { name: "Email", selector: (r) => r.email },
    { name: "City", selector: (r) => r.city },
    { name: "Status", selector: (r) => r.status },
    {
      name: "Actions",
      cell: (row) => (
        <div className="dropdown">
          <button
            className="btn btn-sm btn-secondary dropdown-toggle"
            data-bs-toggle="dropdown"
          >
            Actions
          </button>
          <ul className="dropdown-menu">
            <li>
              <button
                className="dropdown-item"
                onClick={() => changeStatus(row._id, "approved")}
              >
                Approve
              </button>
            </li>
            <li>
              <button
                className="dropdown-item"
                onClick={() => changeStatus(row._id, "blocked")}
              >
                Block
              </button>
            </li>
          </ul>
        </div>
      ),
    },
  ];

  return (
    <div className="container mt-4">
      <h2>Agencies</h2>
      <DataTable
        columns={columns}
        data={data?.agencies || []}
        pagination
        progressPending={isLoading}
      />
    </div>
  );
};

export default AgencyList;

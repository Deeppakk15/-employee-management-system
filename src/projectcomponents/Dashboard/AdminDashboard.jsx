import Header from "../other/Header";
import Createtask from "../other/Createtask";
import Alltask from "../other/Alltask";

function AdminDashboard(props) {
  const { setUser, data } = props;

  return (
    <div className="min-h-screen bg-[#0f172a] p-8">
      <Header setUser={setUser} data={data} />
      <Createtask />
      <Alltask />
    </div>
  );
}

export default AdminDashboard;
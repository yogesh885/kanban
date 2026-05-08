import "./components/navrail.css";
import { CgProfile } from "react-icons/cg";
import { MdOutlineGridView } from "react-icons/md";
import { IoPieChart } from "react-icons/io5";
import { GrSort } from "react-icons/gr";
import { MdMessage } from "react-icons/md";
import { IoSettings } from "react-icons/io5";
import { IoFilterSharp } from "react-icons/io5";
import { HiViewGrid } from "react-icons/hi";
import { MdViewList } from "react-icons/md";
import { FaSearch } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";

function App() {
  return (
    <div className="app">
      <SideBar />
      <FilterSidebar />
      <DashBoard />
    </div>
  );
}

function SideBar() {
  return (
    <div className="sidebar">
      <NavRail />
    </div>
  );
}

function FilterSidebar() {
  return (
    <div className="filter-sidebar">
      <SavedFilters />
      <FilterPanel />
    </div>
  );
}

function SavedFilters() {
  return <div>saved filters header</div>;
}

function FilterPanel() {
  return (
    <div>
      <p className="filter-panel-label">
        <IoFilterSharp /> <span>Filter Tasks</span>
      </p>

      <div className="filter-panel-container">
        <Select
          defaultText="Type"
          options={["backlog", "todo", "in-progress", "review", "done"]}
        />
        <Select defaultText="Assigned To" options={["me", "users"]} />
        <Select defaultText="Priority" options={["high", "low", "moderate"]} />
        <Select defaultText="Stage" options={["stage1", "stage2", "stage3"]} />
        <Select defaultText="Activity" options={["act1", "act2", "act3"]} />
      </div>
    </div>
  );
}

export default App;

function DashBoard() {
  return (
    <div className="dashboard">
      <div className="dashboard-top">
        <DashBoardTopBar />
      </div>

      <div className="kanban-container">
        <KanbanColumn />
        <KanbanColumn />
        <KanbanColumn />
      </div>
    </div>
  );
}

function DashBoardTopBar() {
  return (
    <div>
      <View />
      <SearchBar />
    </div>
  );
}

function View() {
  return (
    <div>
      <button>
        <HiViewGrid />
      </button>
      <button>
        <MdViewList />
      </button>
    </div>
  );
}

function SearchBar() {
  return (
    <div>
      <FaSearch />
      <input type="text" />
    </div>
  );
}

function Select({ defaultText, options }) {
  return (
    <select className="select">
      <option value="" disabled selected hidden>
        {defaultText}
      </option>
      {options?.map((option, index) => (
        <option key={index} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

function KanbanColumn({ title }) {
  return (
    <div className="kanban-column">
      <div className="kanban-control-head">
        <p>{title ? { title } : "dsfgdfg"}</p>
        <p className="kanban-title-btn">
          <FaPlus />
        </p>
      </div>

      {/* here all the cards will be displayed */}
      <CardList />
    </div>
  );
}

function CardList({ list = [1, 2, 4] }) {

  return (
    <div className="card-list">
      {
        list?.map((card) => <Card dataData={card} />)
      }
    </div>
  )
}

function Card({ cardData }) {
  return (
    <div className="card">
      <div className="card-head">
        <div className="title">
          <p>title {cardData}</p>
          <p> small font size description</p>
        </div>
        <p className="ticket-number">
          97
        </p>
      </div>
      <div className="card-body">
        <p>this is the small description of the task which will tell the data</p>
      </div>
      <div className="card-bottom">
         <button className="nav-icon">
          <CgProfile />
        </button> <button className="nav-icon">
          <CgProfile />
        </button> <button className="nav-icon">
          <CgProfile />
        </button> <button className="nav-icon">
          <CgProfile />
        </button> <button className="nav-icon">
          <CgProfile />
        </button>
      </div>
    </div>
  );
}

function NavRail() {
  return (
    <div className="navrail">
      <div className="upper-nav">
        <button className="nav-icon">
          <CgProfile />
        </button>
        <button className="nav-icon">
          <MdOutlineGridView />
        </button>
        <button className="nav-icon">
          <GrSort />
        </button>
        <button className="nav-icon">
          <IoPieChart />
        </button>
        <button className="nav-icon">
          <MdMessage />
        </button>
      </div>
      <div className="lower-nav">
        <button className="nav-icon">
          <IoSettings />
        </button>
      </div>
    </div>
  );
}

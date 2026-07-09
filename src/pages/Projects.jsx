import ProjectsNavbar from "../components/projects/navigation/ProjectsNavbar";

import KPICards from "../components/projects/dashboard/KPICards";
import ProjectProgress from "../components/projects/dashboard/ProjectProgress";
import ProjectStatusChart from "../components/projects/dashboard/ProjectStatusChart";
import ResourceAllocation from "../components/projects/dashboard/ResourceAllocation";
import PendingTasks from "../components/projects/dashboard/PendingTasks";
import RecentProjectsTable from "../components/projects/dashboard/RecentProjectsTable";
import RecentActivities from "../components/projects/dashboard/RecentActivities";
import AIInsights from "../components/projects/dashboard/AIInsights";

import {
  Plus,
  UserPlus,
  Download,
} from "lucide-react";

export default function Projects() {

  return (

    <div className="space-y-8 pb-10">

      <div className="flex flex-col lg:flex-row justify-between lg:items-start gap-6">

        <div>

          <h1 className="text-4xl font-bold">

            Projects

          </h1>

          <p className="text-gray-500 mt-2">

            Manage engineering, software and manufacturing projects.

          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <button className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 shadow">

            <Plus size={18}/>

            New Project

          </button>

          <button className="border border-red-700 text-red-700 hover:bg-red-50 px-5 py-3 rounded-xl font-semibold flex items-center gap-2">

            <UserPlus size={18}/>

            Assign Task

          </button>

          <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2">

            <Download size={18}/>

            Export

          </button>

        </div>

      </div>

      <ProjectsNavbar />

      <KPICards />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <ProjectProgress />

        <ProjectStatusChart />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <ResourceAllocation />

        <PendingTasks />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <RecentProjectsTable />

        <RecentActivities />

      </div>

      <AIInsights />

    </div>

  );

}
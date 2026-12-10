//STEP 93: IMPLEMENTING THE USER-CHART SECTION, HERE WE USE 'CHART.JS' AND WE DESIGN A GRAPH FOR ROLES AND TOTAL USERS:

import { RolesEnum, type IAuthUser } from "../../../types/auth.types";
import { Line } from "react-chartjs-2";
//REMEMBER: FOR USING CHARTS IN THE APPLICATION, WE MUST HAVE TO REGISTER AND IMPORT THE 'CATEGORY' FOR THE CHART,USING CHART.JS. CATEGORY LIEK:
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

//FIRST WE NEED TO DEFINE THE INTERFACE, WITH THE PROPERTIES, USERLIST, WICH WE CAN ACCESS IT USING USEAUTH.
interface IProps {
  usersList: IAuthUser[]; //FROM THIS ARRAY, WE GET THE USER INFORMATION,
}

//REMEMBER: WE MUST HAVE TO  Register them before our component to use the chart:
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

//NOW DESTRUCTURE THE PROPS INSIDE THE COMPONENT, AND FOR CREATING THE CHART, WE NEED TO DEFINE THE ARRAY OF ROLE TYPE MEANS WE NEED TO DEFINE LABEL[CHARTLABELS], AND THEN DEFINE THE SIZES [CHARTVALUES]OF THE ROLES. BASED ON THAT WE DESIGN THE CHART.
const UserChartSection = ({ usersList }: IProps) => {
  const chartLabels = [
    RolesEnum.OWNER,
    RolesEnum.MANAGER,
    RolesEnum.ADMIN,
    RolesEnum.USER,
  ];
  const chartValues = []; //HERE I CREATE AN ARRAY FOR COUNTING TOTAL PERSON AS A ROLE

  const ownerCount = usersList.filter((q) =>
    q.roles.includes(RolesEnum.OWNER),
  ).length;
  chartValues.push(ownerCount); //store the length of the owner frequency.

  const managerCount = usersList.filter((q) =>
    q.roles.includes(RolesEnum.MANAGER),
  ).length;
  chartValues.push(managerCount);

  const adminCount = usersList.filter((q) =>
    q.roles.includes(RolesEnum.ADMIN),
  ).length;
  chartValues.push(adminCount);

  const userCount = usersList.filter((q) =>
    q.roles.includes(RolesEnum.USER),
  ).length;
  chartValues.push(userCount);

  //NOW CREATE AN OBJECT, THAT HAS SOME PROPERTY TO DESING THE CHART:
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: { display: false },
      },
      y: {
        ticks: { stepSize: 5 }, //OPTIONS FOR Y, INTERVAL OF 5.
      },
    },
  };

  //NOW ALONG WITH CHART OPTIONS, WE NEED TO DEFINE THE CHART DATA:
  const chartData = {
    labels: chartLabels,
    datasets: [
      {
        label: "count",
        data: chartValues,
        // borderColor: ""
        pointBorderColor: "transparent",
        tension: 0.25,
      },
    ],
  };

  
  {/* HERE, WE RETURN THE CHART, USING LINE COMPONENT, ACCESSING IT FORM REACT-CHARTJS-2, AS WELL AS MAINING THE HEIGHT AND WIDHT USING THE CLASSNAME.   */}
return (
  <div className="w-full h-137.5">
    <h1 className="text-center font-bold text-xl my-2 py-2">
      Users Chart
    </h1>

    <div className="w-full h-120">
      <Line options={chartOptions} data={chartData} />
    </div>
  </div>
);
};

export default UserChartSection;

// REMEMBER: maintainAspectRatio: false is the key property you were missing. One more thing: If the chart width still doesn't increase, check its parent containers. A chart with w-full cannot become wider than its parent.
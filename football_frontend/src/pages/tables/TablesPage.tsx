
import LivePLTable from "../../components/table/league_tables/LivePLTable";
import PredictionTable from "../../components/table/league_tables/PredictionTable";


function TablesPage() {
    return (
        <div className="flex ">
            <LivePLTable />
            <PredictionTable />
        </div>

    )
}

export default TablesPage;
import { Link } from "react-router";
import type { Group } from "../../pages/group/MyGroups";

interface GroupSummaryProps {
    group: Group
}

function GroupSummary({ group }: GroupSummaryProps) {
    return (
        <Link to={`/groups/${group.id}`} className="block">
            <div
                className="group hover:bg-secondary bg-surface border border-border shadow-custom p-6 m-4 rounded-2xl 
                        flex justify-between transition-all duration-200 ease-out hover:-translate-y-1 cursor-pointer"
                
            >
                <div className="group-hover:text-black">
                    <div className="font-extrabold text-gray-300 text-2xl group-hover:text-black">
                        {group.name}
                    </div>
                    <div className="font-medium text-gray-300 text-sm mt-2 group-hover:text-black">
                        Owner: {group.owner_id}
                    </div>
                </div>
                <div className="group-hover:text-black">
                    <div className=" group-hover:text-black">Leader: </div>
                    <div className="group-hover:text-black">Current Position: </div>
                </div>
            </div>
        </Link>
    );
}
export default GroupSummary;
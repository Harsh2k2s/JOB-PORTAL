import { useSelector } from "react-redux"
import { Badge } from "./ui/badge"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "./ui/table"

const AppliedJobTable = () => {
  const {allAppliedJobs}=useSelector(store=>store.job);
  return (
    <div>
      <Table>
        <TableCaption>A list of your applied jobs</TableCaption>
        <TableHeader>
            <TableRow>
                <TableHead>Date</TableHead>  {/*yaha pe ye dikhega na kab apply kiye ho,aur uska role kiya tha,ko si company me apply kiye ho & status ki rejected hue ho ya selected */}
                <TableHead>Job Role</TableHead>
                <TableHead>Company</TableHead>
                <TableHead className="text-right">Status</TableHead>
            </TableRow>
        </TableHeader>
        <TableBody> {/*TableBody ke andar mujhe wo saare jobs dikhane hai jitne bhi job maine apply kar rakhe hai */}
            {
                 !allAppliedJobs || allAppliedJobs.length <= 0 ? (
                    <TableRow>
                      <TableCell colSpan={4}>You haven't applied any job yet.</TableCell>
                    </TableRow>
                  ):(
                     allAppliedJobs.map((appliedJob)=>(
                      <TableRow key={appliedJob._id}>
                          <TableCell>{appliedJob?.createdAt?.split("T")[0]}</TableCell>
                          <TableCell>{appliedJob.job?.title}</TableCell>
                          <TableCell>{appliedJob.job?.company?.name}</TableCell>
                          <TableCell className="text-right"><Badge className={`${appliedJob?.status === "rejected" ? 'bg-red-400' : appliedJob.status === 'pending' ? 'bg-gray-400' : 'bg-green-400'}`}>{appliedJob.status.toUpperCase()}</Badge></TableCell>
                        {/*iss Badge ke andar basically ye aayega ki selected ya fir rejected */}
                      </TableRow>
                     )
                ))
            }
        </TableBody>
      </Table>
    </div>
  )
}

export default AppliedJobTable


//Application Table (matlab jaha pe tumhare saare Applications,matlab jo bhi tum apply kiye ho na jis bhi company me wo sab display hone wala hai

import { Badge } from "./ui/badge"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "./ui/table"

const AppliedJobTable = () => {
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
                [1,2,3,4].map((item,index)=>(
                    <TableRow key={index}>
                        <TableCell>17-07-2026</TableCell>  {/*TableCell ke andar wahi chiz aayega, matlab kon si date ko apply kiye the */}
                        <TableCell>Frontend Developer</TableCell> {/*isme title aayega(matlab role kon sa tha) */}
                        <TableCell>Google</TableCell> {/*yaha pe company kon si thi*/}
                        <TableCell className="text-right"><Badge>Selected</Badge></TableCell> {/*iss Badge ke andar basically ye aayega ki selected ya fir rejected */}
                    </TableRow>
                ))
            }
        </TableBody>
      </Table>
    </div>
  )
}

export default AppliedJobTable


//Application Table (matlab jaha pe tumhare saare Applications,matlab jo bhi tum apply kiye ho na jis bhi company me wo sab display hone wala hai

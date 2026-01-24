import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Phone, Users, Bus, Home, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const ImportantContacts = () => {
    const contacts = [
        {
            id: 1,
            name: "Mr. M. R. Sibi",
            role: "Transport Incharge",
            phone: "99949 20190",
            icon: <Bus className="mr-2 h-3 w-3" />,
            color: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200"
        },
        {
            id: 2,
            name: "Mr. M. Mohan",
            role: "Transport Incharge",
            phone: "63830 54401",
            icon: <Bus className="mr-2 h-3 w-3" />,
            color: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200"
        },
        {
            id: 3,
            name: "Dr. A. Karthik",
            role: "Accommodation Incharge",
            phone: "97891 11450",
            icon: <Home className="mr-2 h-3 w-3" />,
            color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200"
        },
        {
            id: 4,
            name: "Mr. K. Yuvaraj",
            role: "Accommodation Incharge",
            phone: "63697 16179",
            icon: <Home className="mr-2 h-3 w-3" />,
            color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200"
        },
        {
            id: 5,
            name: "Dr. S. Poornima",
            role: "Accommodation Incharge",
            phone: "99946 25815",
            icon: <Home className="mr-2 h-3 w-3" />,
            color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200"
        },
        {
            id: 6,
            name: "Dr. S. Muthukannan",
            role: "DPE (For More Details)",
            phone: "94440 36313",
            icon: <Info className="mr-2 h-3 w-3" />,
            color: "bg-purple-100 text-purple-800 hover:bg-purple-200 border-purple-200"
        },
    ];

    return (
        <section className="container mx-auto px-4 py-8 relative z-10">
            <Card className="overflow-hidden border-none shadow-xl bg-white/90 backdrop-blur-sm">
                <CardHeader className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-6">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-white/20 rounded-full backdrop-blur-md">
                            <Users className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl font-bold">Important Contacts</CardTitle>
                            <CardDescription className="text-indigo-100 text-base">
                                Key personnel for Transport, Accommodation, and General Enquiries
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    {/* Desktop View */}
                    <div className="hidden md:block">
                        <Table>
                            <TableHeader className="bg-muted/50">
                                <TableRow>
                                    <TableHead className="w-[80px] text-center font-bold">S.No</TableHead>
                                    <TableHead className="font-bold">Name</TableHead>
                                    <TableHead className="font-bold">Roles</TableHead>
                                    <TableHead className="text-right font-bold pr-8">Contact</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {contacts.map((contact) => (
                                    <TableRow key={contact.id} className="hover:bg-muted/30 transition-colors">
                                        <TableCell className="text-center font-medium text-muted-foreground">
                                            {contact.id}
                                        </TableCell>
                                        <TableCell className="font-semibold text-base text-foreground">
                                            {contact.name}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="secondary" className={`${contact.color} px-3 py-1 font-medium`}>
                                                <span className="flex items-center">
                                                    {contact.icon}
                                                    {contact.role}
                                                </span>
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" className="hover:text-indigo-600 hover:bg-indigo-50" asChild>
                                                <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                                                    <Phone className="h-4 w-4 mr-2" />
                                                    {contact.phone}
                                                </a>
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Mobile View */}
                    <div className="md:hidden flex flex-col gap-4 p-4 bg-slate-50/50">
                        {contacts.map((contact) => (
                            <div
                                key={contact.id}
                                className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 flex flex-col gap-3 relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-purple-500"></div>
                                <div className="flex justify-between items-start pl-2">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-mono text-slate-400">#{contact.id}</span>
                                            <h3 className="font-bold text-lg text-slate-800">{contact.name}</h3>
                                        </div>
                                        <Badge variant="outline" className={`${contact.color} text-xs border`}>
                                            <span className="flex items-center">
                                                {contact.icon}
                                                {contact.role}
                                            </span>
                                        </Badge>
                                    </div>
                                </div>

                                <a
                                    href={`tel:${contact.phone.replace(/\s/g, "")}`}
                                    className="mt-1 w-full flex items-center justify-center gap-2 py-2.5 bg-slate-50 hover:bg-indigo-50 border border-slate-200 rounded-lg text-indigo-700 font-semibold transition-all active:scale-[0.98]"
                                >
                                    <Phone className="w-4 h-4" />
                                    <span>{contact.phone}</span>
                                </a>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </section>
    );
};

export default ImportantContacts;

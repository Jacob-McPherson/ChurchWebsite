import { teamData } from "@/data/teamData";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";

export default async function TeamMemberPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params; // no need to await

  const member = teamData.find((m) => m.id === id);

  if (!member) {
    return notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <Link
        href="/about"
        className="text-blue-600 hover:underline mb-6 inline-block"
      >
        ← Back to Team
      </Link>

      {/* Image */}
      <div className="relative w-full h-80 sm:h-[500px] rounded-xl mb-8">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover rounded-xl"
        />
      </div>

      {/* Name */}
      <h1 className="text-4xl font-bold mb-2">
        {member.name}
      </h1>

      {/* Role */}
      <p className="text-gray-500 mb-6">
        {member.role}
      </p>

      {/* Bio */}
      <div className="space-y-6 text-lg leading-relaxed">
        {member.bio}
      </div>
    </div>
  );
}
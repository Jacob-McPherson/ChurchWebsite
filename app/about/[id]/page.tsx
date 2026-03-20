import { teamData } from "@/data/teamData";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";

export default async function TeamMemberPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;

  const member = teamData.find((m) => m.id === id);

  if (!member) return notFound();

  return (
    <section className="bg-white min-h-screen py-16 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Top */}
        <div className="flex items-center justify-between mb-10">
          <Link
            href="/about"
            className="text-sm text-gray-500 hover:text-gray-900 transition"
          >
            ← Back to Team
          </Link>

          <span className="text-sm text-gray-400">Team</span>
        </div>

        {/* Profile Header */}
        <div className="grid md:grid-cols-[200px_1fr] gap-8 items-center mb-12">
          <div className="relative w-full h-[220px] md:h-[200px] rounded-2xl overflow-hidden">
            <Image
              src={member.image}
              alt={member.name}
              fill
              className="object-cover"
            />
          </div>

          <div>
            <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-2">
              {member.name}
            </h1>

            <p className="text-gray-500 text-lg">
              {member.role}
            </p>
          </div>
        </div>

        {/* Bio Section */}
        <div className="border-t pt-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            About
          </h2>

          <div className="text-lg leading-relaxed text-gray-700 space-y-5 whitespace-pre-line">
            {member.bio}
          </div>
        </div>
      </div>
    </section>
  );
}

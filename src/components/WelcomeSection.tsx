import React from "react";
import { weddingData } from "@/data/wedding";
import { OrnamentalDivider } from "./OrnamentalDivider";

export function WelcomeSection() {
  return (
    <section
      id="invitation"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#F8F3E8] relative overflow-hidden"
    >
      {/* Delicate background ornament */}
      <div className="max-w-4xl mx-auto space-y-12 sm:space-y-16">
        {/* Pakistani Urdu (Nastaliq) Invitation Card — Displayed First */}
        <div
          dir="rtl"
          lang="ur"
          className="relative rounded-3xl bg-[#FCF9F2] border-2 border-[#B58B35]/30 p-8 sm:p-14 md:p-16 shadow-xl text-center"
        >
          {/* Ornate Corner Accents */}
          <div className="absolute top-4 left-4 w-10 h-10 border-t-2 border-l-2 border-[#B58B35] rounded-tl-lg pointer-events-none" />
          <div className="absolute top-4 right-4 w-10 h-10 border-t-2 border-r-2 border-[#B58B35] rounded-tr-lg pointer-events-none" />
          <div className="absolute bottom-4 left-4 w-10 h-10 border-b-2 border-l-2 border-[#B58B35] rounded-bl-lg pointer-events-none" />
          <div className="absolute bottom-4 right-4 w-10 h-10 border-b-2 border-r-2 border-[#B58B35] rounded-br-lg pointer-events-none" />

          {/* Bismillah Calligraphy */}
          <div className="mb-6">
            <p
              className="font-urdu text-[#243A2D] text-2xl sm:text-3xl md:text-4xl leading-[2.3]"
              dir="rtl"
            >
              {weddingData.bismillahArabic}
            </p>
            <p className="font-urdu text-xs sm:text-sm text-[#9DA78B] mt-2 leading-[2.2]">
              {weddingData.urduInvitation.bismillahUrdu}
            </p>
          </div>

          <OrnamentalDivider variant="gold" symbol="diamond" className="my-6" />

          {/* Royal Heading */}
          <div className="inline-block px-7 py-2 rounded-full bg-[#B58B35]/10 border border-[#B58B35]/30 mb-8">
            <span className="font-urdu text-[#B58B35] text-sm sm:text-base font-semibold leading-[2]">
              {weddingData.urduInvitation.heading}
            </span>
          </div>

          {/* Host Invitation Line */}
          <div className="max-w-2xl mx-auto space-y-5">
            <h3 className="font-urdu text-2xl sm:text-3xl text-[#243A2D] font-bold leading-[2.2]">
              {weddingData.urduInvitation.invitationBy}
            </h3>

            <p className="font-urdu text-base sm:text-lg text-[#5E5A4F] leading-[2.4]">
              {weddingData.urduInvitation.body}
            </p>
          </div>

          {/* Couple Spotlight Presentation */}
          <div className="my-10 py-7 px-4 sm:px-8 rounded-2xl bg-white/70 border border-[#B58B35]/20 max-w-xl mx-auto shadow-xs">
            <div className="space-y-2">
              <span className="font-urdu text-xs sm:text-sm text-[#9DA78B] leading-[2] block">
                {weddingData.urduInvitation.groomLabel}
              </span>
              <p className="font-urdu text-2xl sm:text-3xl font-bold text-[#243A2D] leading-[2.2]">
                {weddingData.urduInvitation.groomName}
              </p>
            </div>

            <div className="my-4 flex items-center justify-center gap-3">
              <div className="h-[1px] w-12 bg-[#B58B35]/40" />
              <span className="font-urdu text-lg sm:text-xl text-[#B58B35] leading-[2]">
                {weddingData.urduInvitation.connector}
              </span>
              <div className="h-[1px] w-12 bg-[#B58B35]/40" />
            </div>

            <div className="space-y-2">
              <span className="font-urdu text-xs sm:text-sm text-[#9DA78B] leading-[2] block">
                {weddingData.urduInvitation.brideLabel}
              </span>
              <p className="font-urdu text-2xl sm:text-3xl font-bold text-[#243A2D] leading-[2.2]">
                {weddingData.urduInvitation.brideName}
              </p>
            </div>
          </div>

          {/* Invitation Call to Events */}
          <p className="font-urdu text-base sm:text-lg text-[#243A2D] font-medium max-w-2xl mx-auto leading-[2.4]">
            {weddingData.urduInvitation.eventInvite}
          </p>

          <OrnamentalDivider variant="gold" symbol="floral" className="my-8" />

          {/* Closing Inshallah */}
          <p className="font-urdu text-sm sm:text-base text-[#9DA78B] leading-[2.2]">
            {weddingData.urduInvitation.closing}
          </p>
        </div>

        {/* Main Printed Invitation Card Representation (English) */}
        <div className="relative rounded-3xl bg-[#FCF9F2] border-2 border-[#B58B35]/30 p-8 sm:p-14 md:p-16 shadow-xl text-center">
          {/* Ornate Corner Accents */}
          <div className="absolute top-4 left-4 w-10 h-10 border-t-2 border-l-2 border-[#B58B35] rounded-tl-lg pointer-events-none" />
          <div className="absolute top-4 right-4 w-10 h-10 border-t-2 border-r-2 border-[#B58B35] rounded-tr-lg pointer-events-none" />
          <div className="absolute bottom-4 left-4 w-10 h-10 border-b-2 border-l-2 border-[#B58B35] rounded-bl-lg pointer-events-none" />
          <div className="absolute bottom-4 right-4 w-10 h-10 border-b-2 border-r-2 border-[#B58B35] rounded-br-lg pointer-events-none" />

          {/* Bismillah Calligraphy */}
          <div className="mb-6">
            <p
              className="font-urdu text-[#243A2D] text-2xl sm:text-3xl md:text-4xl leading-[2.3]"
              dir="rtl"
            >
              {weddingData.bismillahArabic}
            </p>
            <p className="font-serif italic text-xs sm:text-sm text-[#9DA78B] mt-2">
              {weddingData.bismillahEnglish}
            </p>
          </div>

          <OrnamentalDivider variant="gold" symbol="diamond" className="my-6" />

          {/* Royal Heading */}
          <div className="inline-block px-6 py-1.5 rounded-full bg-[#B58B35]/10 border border-[#B58B35]/30 mb-8">
            <span className="font-serif uppercase tracking-[0.25em] text-[#B58B35] text-xs sm:text-sm font-semibold">
              {weddingData.mainInvitationMessage.heading}
            </span>
          </div>

          {/* Host / Grandmother's Invitation Line */}
          <div className="max-w-2xl mx-auto space-y-4">
            <h3 className="font-display text-2xl sm:text-3xl text-[#243A2D] font-bold tracking-tight">
              {weddingData.mainInvitationMessage.invitationBy}
            </h3>

            <p className="font-serif text-base sm:text-lg text-[#5E5A4F] leading-relaxed">
              {weddingData.mainInvitationMessage.body}
            </p>
          </div>

          {/* Couple Spotlight Presentation */}
          <div className="my-10 py-6 px-4 sm:px-8 rounded-2xl bg-white/70 border border-[#B58B35]/20 max-w-xl mx-auto shadow-xs">
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-widest text-[#9DA78B] font-serif">
                The Groom
              </span>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#243A2D]">
                {weddingData.groom.fullName}
              </p>
              {weddingData.groom.qualifications && (
                <p className="font-serif text-xs sm:text-sm text-[#B58B35] font-semibold">
                  {weddingData.groom.qualifications}
                </p>
              )}
            </div>

            <div className="my-3 flex items-center justify-center gap-3">
              <div className="h-[1px] w-12 bg-[#B58B35]/40" />
              <span className="font-script text-2xl sm:text-3xl text-[#B58B35]">
                with
              </span>
              <div className="h-[1px] w-12 bg-[#B58B35]/40" />
            </div>

            <div className="space-y-1">
              <span className="text-xs uppercase tracking-widest text-[#9DA78B] font-serif">
                The Bride
              </span>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#243A2D]">
                {weddingData.bride.fullName}
              </p>
              {weddingData.bride.qualifications && (
                <p className="font-serif text-xs sm:text-sm text-[#B58B35] font-semibold">
                  {weddingData.bride.qualifications}
                </p>
              )}
            </div>
          </div>

          {/* Invitation Call to Events */}
          <p className="font-serif text-base sm:text-lg text-[#243A2D] font-medium max-w-2xl mx-auto leading-relaxed">
            {weddingData.mainInvitationMessage.eventInvite}
          </p>

          <OrnamentalDivider variant="gold" symbol="floral" className="my-8" />

          {/* Compliments badge */}
          <p className="font-serif italic text-xs sm:text-sm text-[#9DA78B] uppercase tracking-wider">
            Inshallah
          </p>
        </div>
      </div>
    </section>
  );
}

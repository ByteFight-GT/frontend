"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Search, Users } from "lucide-react";
import { ApiError } from "@/app/types/api-error";
import {
  deleteMyFindTeamProfile,
  getMyFindTeamProfile,
  getSuggestedFindTeamProfiles,
  saveMyFindTeamProfile,
  searchProfiles,
  type FindTeamProfile,
  type FindTeamProfileRequest,
  type ProfilePage,
  type SearchProfilesParams,
  type SuggestedFindTeamProfile,
} from "@/api/findTeam";
import { Button, Card, CardContent, Input } from "@/components";
import { profilePath } from "@/utils/profile";

const PAGE_SIZE = 10;
const SUGGESTION_PAGE_SIZE = 5;

const EMPTY_PROFILE_FORM: FindTeamProfileRequest = {
  description: "",
  major: "",
  school: "",
};

function ProfileResult({
  profile,
  matchingFields,
}: {
  profile: FindTeamProfile;
  matchingFields?: string[];
}) {
  return (
    <Card>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <Link
              href={profilePath(profile.username)}
              className="text-lg font-semibold text-complementary hover:underline"
            >
              {profile.fullName || profile.username}
            </Link>
            {profile.fullName && (
              <p className="text-sm text-muted-foreground">@{profile.username}</p>
            )}
          </div>
          {matchingFields && matchingFields.length > 0 && (
            <span className="text-sm text-primary">
              Matches: {matchingFields.join(", ")}
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          {profile.major && <span>{profile.major}</span>}
          {profile.school && <span>{profile.school}</span>}
          {profile.graduationYear && (
            <span>Graduates {profile.graduationYear}</span>
          )}
        </div>
        {profile.description && (
          <p className="whitespace-pre-wrap text-sm">{profile.description}</p>
        )}
      </CardContent>
    </Card>
  );
}

function getApiMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiError) {
    if (error.problem?.detail) {
      return `${fallback}: ${error.problem.detail}`;
    } else if (error.problem) {
      return `${fallback}: ${error.problem.status} ${error.problem.error}`;
    } else {
      return `${fallback}: ${error.status} ${error.name}`;
    }
  }
  return fallback;
}

export default function FindTeamPage() {
  const [form, setForm] = useState<FindTeamProfileRequest>(EMPTY_PROFILE_FORM);
  const [profile, setProfile] = useState<FindTeamProfile | null>(null);
  const [profileLoaded, setProfileLoaded] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [filters, setFilters] = useState<SearchProfilesParams>({
    query: "",
    major: "",
    school: "",
    page: 0,
    size: PAGE_SIZE,
  });
  const [searchText, setSearchText] = useState("");
  const [majorFilter, setMajorFilter] = useState("");
  const [schoolFilter, setSchoolFilter] = useState("");
  const [graduationYearFilter, setGraduationYearFilter] = useState("");
  const [profilesPage, setProfilesPage] =
    useState<ProfilePage<FindTeamProfile> | null>(null);
  const [isSearching, setIsSearching] = useState(true);
  const [searchError, setSearchError] = useState<string | null>(null);

  const [suggestions, setSuggestions] =
    useState<ProfilePage<SuggestedFindTeamProfile> | null>(null);
  const [suggestionError, setSuggestionError] = useState<string | null>(null);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    getMyFindTeamProfile({ signal: controller.signal })
      .then((currentProfile) => {
        setProfile(currentProfile);
        setForm({
          description: currentProfile.description ?? "",
          major: currentProfile.major ?? "",
          school: currentProfile.school ?? "",
          graduationYear: currentProfile.graduationYear ?? undefined,
        });
        setProfileError(null);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        if (error instanceof ApiError && error.status === 404) {
          setProfile(null);
          setForm(EMPTY_PROFILE_FORM);
          setProfileError(null);
        } else if (error instanceof ApiError && error.status === 401) {
          setProfileError("Sign in to create or manage your teammate profile.");
        } else {
          setProfileError(
            getApiMessage(error, "Unable to load your teammate profile"),
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setProfileLoaded(true);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setIsSearching(true);
    setSearchError(null);
    searchProfiles(filters, { signal: controller.signal })
      .then(setProfilesPage)
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setSearchError(
          getApiMessage(error, "Unable to search teammate profile"),
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsSearching(false);
      });

    return () => controller.abort();
  }, [filters]);

  useEffect(() => {
    if (!profile) {
      setSuggestions(null);
      return;
    }

    const controller = new AbortController();
    setIsLoadingSuggestions(true);
    setSuggestionError(null);
    getSuggestedFindTeamProfiles(0, SUGGESTION_PAGE_SIZE, {
      signal: controller.signal,
    })
      .then(setSuggestions)
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setSuggestionError(
          getApiMessage(error, "Unable to load teammate suggestions"),
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoadingSuggestions(false);
      });

    return () => controller.abort();
  }, [profile]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const year = graduationYearFilter.trim()
      ? Number(graduationYearFilter)
      : undefined;
    if (year !== undefined && (!Number.isInteger(year) || year < 1900 || year > 2200)) {
      setSearchError("Enter a graduation year between 1900 and 2200.");
      return;
    }

    setFilters({
      query: searchText.trim(),
      major: majorFilter.trim(),
      school: schoolFilter.trim(),
      graduationYear: year,
      page: 0,
      size: PAGE_SIZE,
    });
  }

  function updateForm<K extends keyof FindTeamProfileRequest>(
    key: K,
    value: FindTeamProfileRequest[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSaveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSavingProfile(true);
    setProfileError(null);
    setNotice(null);

    const request = {
      description: form.description?.trim() || undefined,
      major: form.major?.trim() || undefined,
      school: form.school?.trim() || undefined,
      graduationYear: form.graduationYear,
    };

    try {
      const savedProfile = await saveMyFindTeamProfile(request, Boolean(profile));
      setProfile(savedProfile);
      setForm({
        description: savedProfile.description ?? "",
        major: savedProfile.major ?? "",
        school: savedProfile.school ?? "",
        graduationYear: savedProfile.graduationYear ?? undefined,
      });
      setNotice("Your teammate profile has been saved.");
    } catch (error) {
      setProfileError(
        getApiMessage(error, "Unable to save your teammate profile"),
      );
    } finally {
      setIsSavingProfile(false);
    }
  }

  async function handleDeleteProfile() {
    if (!window.confirm("Delete your teammate profile?")) return;
    setIsSavingProfile(true);
    setProfileError(null);
    setNotice(null);
    try {
      await deleteMyFindTeamProfile();
      setProfile(null);
      setForm(EMPTY_PROFILE_FORM);
      setNotice("Your teammate profile has been deleted.");
    } catch (error) {
      setProfileError(
        getApiMessage(error, "Unable to delete your teammate profile"),
      );
    } finally {
      setIsSavingProfile(false);
    }
  }

  const profiles = profilesPage?.content ?? [];
  const totalPages = profilesPage?.totalPages ?? 0;
  const currentPage = profilesPage?.number ?? 0;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 pb-12">
      <header className="space-y-3">
        <h1 className="text-4xl font-bold lg:text-5xl">Find a Teammate</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Discover players by name, major, school, or graduation year. Add your
          profile to help teammates find you.
        </p>
      </header>

      <section aria-labelledby="own-profile-heading" className="space-y-4">
        <div>
          <h2 id="own-profile-heading" className="text-2xl font-semibold">
            Your teammate profile
          </h2>
          <p className="text-sm text-muted-foreground">
            Profile details are public to help other players find you.
          </p>
        </div>
        {profileError && (
          <Card role="alert" className="border-destructive/50">
            <CardContent className="text-destructive-foreground">
              {profileError}
            </CardContent>
          </Card>
        )}
        {notice && (
          <p role="status" className="text-sm text-success">
            {notice}
          </p>
        )}
        {!profileLoaded ? (
          <p className="text-muted-foreground">Loading your profile...</p>
        ) : !profileError || profile ? (
          <Card>
            <CardContent>
              <form className="space-y-4" onSubmit={handleSaveProfile}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-1 text-sm">
                    <span>Major</span>
                    <Input
                      value={form.major ?? ""}
                      onChange={(event) => updateForm("major", event.target.value)}
                      maxLength={256}
                    />
                  </label>
                  <label className="space-y-1 text-sm">
                    <span>School</span>
                    <Input
                      value={form.school ?? ""}
                      onChange={(event) => updateForm("school", event.target.value)}
                      maxLength={150}
                    />
                  </label>
                  <label className="space-y-1 text-sm">
                    <span>Graduation year</span>
                    <Input
                      type="number"
                      min={1900}
                      max={2200}
                      value={form.graduationYear ?? ""}
                      onChange={(event) =>
                        updateForm(
                          "graduationYear",
                          event.target.value ? Number(event.target.value) : undefined,
                        )
                      }
                    />
                  </label>
                </div>
                <label className="block space-y-1 text-sm">
                  <span>About you</span>
                  <textarea
                    className="min-h-24 w-full border border-border bg-secondary px-3 py-2 text-sm"
                    value={form.description ?? ""}
                    onChange={(event) =>
                      updateForm("description", event.target.value)
                    }
                    maxLength={512}
                    placeholder="What kind of teammates are you looking for?"
                  />
                </label>
                <div className="flex flex-wrap gap-3">
                  <Button
                    type="submit"
                    disabled={
                      isSavingProfile ||
                      !profileLoaded ||
                      (!form.description?.trim() &&
                        !form.major?.trim() &&
                        !form.school?.trim() &&
                        !form.graduationYear)
                    }
                  >
                    {isSavingProfile
                      ? "Saving..."
                      : profile
                        ? "Update profile"
                        : "Create profile"}
                  </Button>
                  {profile && (
                    <Button
                      type="button"
                      variant="outline"
                      disabled={isSavingProfile}
                      onClick={handleDeleteProfile}
                    >
                      Delete profile
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        ) : (
          <p className="text-muted-foreground">
            Sign in to create or manage your teammate profile.
          </p>
        )}
      </section>

      {profile && (
        <section aria-labelledby="suggestions-heading" className="space-y-4">
          <div>
            <h2 id="suggestions-heading" className="text-2xl font-semibold">
              Suggested teammates
            </h2>
            <p className="text-sm text-muted-foreground">
              Suggestions are ranked by how many profile details you share.
            </p>
          </div>
          {suggestionError && (
            <Card role="alert" className="border-destructive/50">
              <CardContent className="p-2 text-destructive-foreground">
                {suggestionError}
              </CardContent>
            </Card>
          )}
          {isLoadingSuggestions ? (
            <p className="text-muted-foreground">Finding suggested teammates...</p>
          ) : suggestions?.content.length ? (
            suggestions.content.map(({ profile: suggestedProfile, matchingFields }) => (
              <ProfileResult
                key={suggestedProfile.playerUuid}
                profile={suggestedProfile}
                matchingFields={matchingFields}
              />
            ))
          ) : (
            !suggestionError && (
              <p className="text-muted-foreground">
                No suggested teammates yet. Add more profile details or check
                back later.
              </p>
            )
          )}
        </section>
      )}

      <section aria-labelledby="search-profiles-heading" className="space-y-4">
        <div>
          <h2 id="search-profiles-heading" className="text-2xl font-semibold">
            Search teammate profiles
          </h2>
          <p className="text-sm text-muted-foreground">
            Search all public profiles or narrow the results with filters.
          </p>
        </div>
        <Card>
          <CardContent>
            <form className="space-y-4" onSubmit={handleSearch}>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <label className="space-y-1 text-sm">
                  <span>Name or keywords</span>
                  <Input
                    value={searchText}
                    onChange={(event) => setSearchText(event.target.value)}
                    placeholder="Name, major, or bio"
                  />
                </label>
                <label className="space-y-1 text-sm">
                  <span>Major</span>
                  <Input
                    value={majorFilter}
                    onChange={(event) => setMajorFilter(event.target.value)}
                  />
                </label>
                <label className="space-y-1 text-sm">
                  <span>School</span>
                  <Input
                    value={schoolFilter}
                    onChange={(event) => setSchoolFilter(event.target.value)}
                  />
                </label>
                <label className="space-y-1 text-sm">
                  <span>Graduation year</span>
                  <Input
                    type="number"
                    min={1900}
                    max={2200}
                    value={graduationYearFilter}
                    onChange={(event) =>
                      setGraduationYearFilter(event.target.value)
                    }
                  />
                </label>
              </div>
              <Button type="submit" disabled={isSearching}>
                <Search aria-hidden="true" className="h-4 w-4" />
                {isSearching ? "Searching..." : "Search profiles"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {searchError && (
          <Card role="alert" className="border-destructive/50">
            <CardContent className="text-destructive-foreground">
              {searchError}
            </CardContent>
          </Card>
        )}

        {isSearching ? (
          <p className="py-4 text-center text-muted-foreground">
            Loading teammate profiles...
          </p>
        ) : profiles.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-10 text-center">
            <Users aria-hidden="true" className="h-7 w-7 text-primary" />
            <h3 className="text-xl font-semibold">No teammate profiles found</h3>
            <p className="max-w-md text-muted-foreground">
              Try different filters, or create a profile so teammates can find you.
            </p>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground">
              {profilesPage?.totalElements ?? profiles.length}{" "}
              {(profilesPage?.totalElements ?? profiles.length) === 1
                ? "profile"
                : "profiles"}
            </p>
            {profiles.map((result) => (
              <ProfileResult key={result.playerUuid} profile={result} />
            ))}
            {totalPages > 1 && (
              <nav
                aria-label="Profile search results pages"
                className="flex items-center justify-between border-t border-border pt-4"
              >
                <Button
                  type="button"
                  variant="outline"
                  disabled={currentPage <= 0 || isSearching}
                  onClick={() =>
                    setFilters((current) => ({
                      ...current,
                      page: currentPage - 1,
                    }))
                  }
                >
                  <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                  Previous
                </Button>
                <span className="text-sm text-muted-foreground">
                  Page {currentPage + 1} of {totalPages}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  disabled={currentPage + 1 >= totalPages || isSearching}
                  onClick={() =>
                    setFilters((current) => ({
                      ...current,
                      page: currentPage + 1,
                    }))
                  }
                >
                  Next
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Button>
              </nav>
            )}
          </>
        )}
      </section>
    </div>
  );
}

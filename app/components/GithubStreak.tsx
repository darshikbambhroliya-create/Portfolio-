"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Calendar, GitCommit, GitBranch, Star, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface Props {
  username: string;
}

interface GitStat {
  user: {
    totalContribution: number;
    currentStreak: number;
    bestDayCommit: number;
  };
  weeks: {
    date: string;
    count: number;
  }[][];
}

const GithubStreak = ({ username }: Props) => {
  const [stats, setStats] = useState<GitStat | null>(null);
  const [loading, isLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch GitHub Data
  useEffect(() => {
    const controller = new AbortController();

    const fetchGithubData = async () => {
      try {
        isLoading(true);
        setError(null);

        const response = await fetch(`/api/github?username=${username}`, {
          signal: controller.signal,
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Error Fetching Data");
        }

        setStats(data);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        setError(
          error instanceof Error ? error.message : "Something went wrong"
        );
      } finally {
        if (!controller.signal.aborted) {
          isLoading(false);
        }
      }
    };

    fetchGithubData();

    return () => controller.abort();
  }, [username]);

  const sectionHeader = (
    <div className="text-center mb-16">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary mb-3">
        四 · 記録 · Consistency
      </p>
      <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
        GitHub <span className="text-primary">Activity</span>
      </h2>
      <div className="jp-divider mt-6">
        <span className="hanko-seal w-2 h-2 rotate-45 inline-block" aria-hidden="true" />
      </div>
    </div>
  );

  // Loading UI
  if (loading) {
    return (
      <section id="github" className="container mx-auto px-6 py-24 scroll-mt-16">
        {sectionHeader}
        <Card className="rounded-none ring-0 p-6 sm:p-8 bg-card border border-border">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-muted w-1/3" />
            <div className="h-20 bg-muted" />
            <div className="h-32 bg-muted" />
          </div>
        </Card>
      </section>
    );
  }

  // Error UI
  if (error) {
    return (
      <section id="github" className="container mx-auto px-6 py-24 scroll-mt-16">
        {sectionHeader}
        <Card className="rounded-none ring-0 p-8 sm:p-10 bg-card border border-border text-center max-w-2xl mx-auto space-y-4">
          <div className="w-11 h-11 mx-auto border border-primary/30 bg-primary/5 flex items-center justify-center">
            <GitCommit className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-sans text-xl font-semibold tracking-tight">
            Contribution Graph Unavailable
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-md mx-auto">
            {error}. You can still view my latest commits and repositories
            directly on GitHub.
          </p>
          <div className="pt-2">
            <Button
              variant="outline"
              className="gap-2 h-10 px-5 font-mono uppercase tracking-[0.12em] text-[11px] border-border hover:border-primary hover:text-primary"
              nativeButton={false}
              render={
                <a
                  href={`https://github.com/${username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }>
              <ExternalLink className="w-3.5 h-3.5" />
              Visit @{username}
            </Button>
          </div>
        </Card>
      </section>
    );
  }

  // GitHub Stats
  const totalContribution = stats?.user.totalContribution ?? 0;

  const currentStreak = stats?.user.currentStreak ?? 0;

  const bestDayCommit = stats?.user.bestDayCommit ?? 0;

  const weeks = stats?.weeks ?? [];

  return (
    <section id="github" className="container mx-auto px-6 py-24 scroll-mt-16">
      {sectionHeader}

      <Card className="rounded-none ring-0 p-6 sm:p-8 lg:p-10 bg-card border border-border overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="space-y-8">
          {/* Heading */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-6 border-b border-border/70">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 border border-primary/30 bg-primary/5 flex items-center justify-center">
                <GitCommit className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="font-sans text-lg sm:text-xl font-semibold tracking-tight leading-none">
                  Contribution Ledger
                </h3>
                <p className="font-mono text-[11px] tracking-[0.06em] text-muted-foreground mt-1.5">
                  @{username}
                </p>
              </div>
            </div>

            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground hover:text-primary transition-colors">
              View Profile
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border border-border divide-y sm:divide-y-0 sm:divide-x divide-border">
            {/* Current Streak */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="p-6 bg-background/50">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <Calendar className="w-3.5 h-3.5 text-primary" />
                Current Streak
              </div>
              <p className="font-mono text-3xl sm:text-4xl font-semibold mt-3 text-foreground tracking-tight">
                {currentStreak}{" "}
                <span className="text-base font-normal text-muted-foreground">
                  days
                </span>
              </p>
            </motion.div>

            {/* Total Contributions */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.16 }}
              className="p-6 bg-background/50">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <GitBranch className="w-3.5 h-3.5 text-primary" />
                Total Contributions
              </div>
              <p className="font-mono text-3xl sm:text-4xl font-semibold mt-3 text-foreground tracking-tight">
                {totalContribution.toLocaleString()}
              </p>
            </motion.div>

            {/* Best Day Commits */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.24 }}
              className="p-6 bg-background/50">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <Star className="w-3.5 h-3.5 text-primary" />
                Best Day Commits
              </div>
              <p className="font-mono text-3xl sm:text-4xl font-semibold mt-3 text-foreground tracking-tight">
                {bestDayCommit}
              </p>
            </motion.div>
          </div>

          {/* GitHub Contribution Graph */}
          <div className="space-y-4">
            <div className="border border-border p-4 sm:p-6 bg-background/60 dark:bg-[#0d1016]">
              <div className="overflow-x-auto">
                <div className="min-w-max">
                  {/* Month Labels */}
                  <div className="flex gap-[3px] mb-2 pl-8">
                    {weeks.map((week, index) => {
                      const firstDay = week[0];

                      const monthStart = week.find((day) => {
                        return new Date(`${day.date}T00:00:00`).getDate() === 1;
                      });

                      const label =
                        index === 0 && firstDay?.date
                          ? new Date(
                              `${firstDay.date}T00:00:00`
                            ).toLocaleDateString("en-US", {
                              month: "short",
                            })
                          : monthStart
                          ? new Date(
                              `${monthStart.date}T00:00:00`
                            ).toLocaleDateString("en-US", {
                              month: "short",
                            })
                          : "";

                      return (
                        <div
                          key={index}
                          className="w-[12px] shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          {label}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex gap-2">
                    {/* Weekday Labels */}
                    <div className="grid grid-rows-7 gap-[3px] font-mono text-[10px] text-muted-foreground">
                      {["", "Mon", "", "Wed", "", "Fri", ""].map(
                        (day, index) => (
                          <div key={index} className="h-[12px] leading-[12px]">
                            {day}
                          </div>
                        )
                      )}
                    </div>

                    {/* Contribution Squares */}
                    <div className="flex gap-[3px]">
                      {weeks.map((week, weekIndex) => (
                        <div
                          key={weekIndex}
                          className="grid grid-rows-7 gap-[3px]">
                          {week.map((day) => (
                            <div
                              key={day.date}
                              title={`${day.count} contributions on ${new Date(
                                `${day.date}T00:00:00`
                              ).toLocaleDateString("en-US", {
                                month: "long",
                                day: "numeric",
                                year: "numeric",
                              })}`}
                              className={`w-[12px] h-[12px] rounded-[1px] border border-black/5 dark:border-white/[0.04] transition-transform hover:scale-125 ${
                                day.count === 0
                                  ? "bg-[#ebe6dc] dark:bg-[#1d222c]"
                                  : day.count < 3
                                  ? "bg-[#c6decb] dark:bg-[#234131]"
                                  : day.count < 6
                                  ? "bg-[#88ba95] dark:bg-[#2f6347]"
                                  : day.count < 10
                                  ? "bg-[#4f8a65] dark:bg-[#498d68]"
                                  : "bg-[#2c593e] dark:bg-[#70ba8f]"
                              }`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mt-6 pt-4 border-t border-border/60 text-[11px] text-muted-foreground">
                <a
                  href="https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/managing-contribution-settings-on-your-profile/viewing-contributions-on-your-profile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors">
                  Learn how GitHub counts contributions
                </a>

                {/* Legend */}
                <div className="flex items-center gap-1.5 font-mono uppercase tracking-[0.12em] text-[10px]">
                  <span>Less</span>

                  {[
                    "bg-[#ebe6dc] dark:bg-[#1d222c]",
                    "bg-[#c6decb] dark:bg-[#234131]",
                    "bg-[#88ba95] dark:bg-[#2f6347]",
                    "bg-[#4f8a65] dark:bg-[#498d68]",
                    "bg-[#2c593e] dark:bg-[#70ba8f]",
                  ].map((color) => (
                    <div
                      key={color}
                      className={`w-[12px] h-[12px] rounded-[1px] border border-black/5 dark:border-white/[0.04] ${color}`}
                    />
                  ))}

                  <span>More</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Card>
    </section>
  );
};

export default GithubStreak;

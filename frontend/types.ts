export const DEFAULT_PROFILE_ID = "00000000-0000-4000-8000-000000000001";

export interface State {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown> & {
    friendly_name?: string;
    casper_control?: boolean;
  };
}

export interface HomeAssistant {
  states: Record<string, State>;
  entities?: Record<
    string,
    {
      icon?: string | null;
      original_icon?: string | null;
      area_id?: string | null;
      device_id?: string | null;
      labels?: string[];
    }
  >;
  devices?: Record<
    string,
    {
      area_id?: string | null;
      parent_device_id?: string | null;
      name?: string | null;
      name_by_user?: string | null;
      labels?: string[];
    }
  >;
  areas?: Record<string, { name: string; labels?: string[] }>;
  config: { time_zone: string };
  language: string;
  formatEntityName?(state: State): string;
  callWS<T>(message: Record<string, unknown>): Promise<T>;
}

export interface Label {
  label_id: string;
  name: string;
}

export interface PanelState {
  hass: HomeAssistant | null;
  narrow: boolean;
}

export interface Entry {
  id: string;
  profile_id?: string;
  entity_id: string;
  day: number;
  start: number;
  duration: number;
  jitter: number;
  probability: number;
  enabled: boolean;
  mode: "power" | "media" | "script";
  cover_start?: "open" | "close";
  end_action: "off" | "stop" | "none";
  script: string;
  media_id: string;
  media_type: string;
}

export interface ControlWindow {
  id: string;
  profile_id?: string;
  start: string;
  end: string;
  enabled: boolean;
}

export interface Profile {
  id: string;
  name: string;
}

export interface Preview {
  entry_id: string;
  profile_id: string;
  entity_id: string;
  source_date: string;
  start: string;
  end: string;
  selected: boolean;
  skip_reasons: ("schedule_paused" | "no_activation_period" | "random")[];
}

export interface Plan {
  enabled: boolean;
  schedule_enabled: boolean;
  entries: Entry[];
  windows: ControlWindow[];
  profiles: Profile[];
  revision: number;
  last_error: string | null;
  last_action?: {
    entity_id: string;
    phase: "start" | "end";
    time: string;
    result: "success" | "failed";
    action?: string;
  } | null;
  preview: Preview[];
}

export interface Proposal extends Entry {
  observed_days: number;
  total_days: number;
}

export interface HistoryResult {
  entity_id?: string;
  proposals: Proposal[];
  usable_days: number;
  partial_days: number;
  diagnostics?: {
    format: number;
    timezone: string;
    samples: number;
    days: {
      date: string;
      initial: boolean | null;
      on: number;
      off: number;
      unknown: number;
      intervals: number;
      short_intervals: number;
      unpaired_ends: number;
      unfinished: boolean;
      complete_day: boolean;
    }[];
  };
}

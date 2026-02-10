import type { SupportedLang } from "@/lib/content";

export type CanonicalSituationId =
  | "door"
  | "public"
  | "work"
  | "vehicle"
  | "detained"
  | "help";

export interface SituationAlias {
  mapsTo: CanonicalSituationId;
  title: string;
  note?: string;
}

export const SITUATION_ALIASES: Partial<
  Record<SupportedLang, Record<string, SituationAlias>>
> = {
  en: {
    // ───────────────
    // PUBLIC
    // ───────────────
    airport: {
      mapsTo: "public",
      title: "Stopped at the airport",
      note: "Airports may have extra screening. Stay calm and ask if you are free to leave.",
    },
    restaurant: {
      mapsTo: "public",
      title: "Stopped at a restaurant",
    },
    street: {
      mapsTo: "public",
      title: "Stopped on the street",
    },
    bus: {
      mapsTo: "public",
      title: "Stopped at a bus or train station",
    },
    school: {
      mapsTo: "public",
      title: "Stopped near a school",
    },

    // ───────────────
    // WORK
    // ───────────────
    jobsite: {
      mapsTo: "work",
      title: "Stopped at work (job site)",
    },
    warehouse: {
      mapsTo: "work",
      title: "Stopped at a warehouse",
    },
    factory: {
      mapsTo: "work",
      title: "Stopped at a factory",
    },

    // ───────────────
    // VEHICLE
    // ───────────────
    traffic: {
      mapsTo: "vehicle",
      title: "Pulled over in a vehicle",
    },
    checkpoint: {
      mapsTo: "vehicle",
      title: "Stopped at a checkpoint",
    },
    rideshare: {
      mapsTo: "vehicle",
      title: "Stopped while in a rideshare",
    },

    // ───────────────
    // DOOR
    // ───────────────
    apartment: {
      mapsTo: "door",
      title: "Someone is at my apartment door",
    },
    house: {
      mapsTo: "door",
      title: "Someone is at my house door",
    },

    // ───────────────
    // DETAINED
    // ───────────────
    jail: {
      mapsTo: "detained",
      title: "In jail or detention",
    },
    holding: {
      mapsTo: "detained",
      title: "In a holding facility",
    },

    // ───────────────
    // HELPING
    // ───────────────
    family: {
      mapsTo: "help",
      title: "Helping a family member",
    },
    friend: {
      mapsTo: "help",
      title: "Helping a friend",
    },
  },

  es: {
    // ───────────────
    // PUBLIC
    // ───────────────
    airport: {
      mapsTo: "public",
      title: "Detenido en el aeropuerto",
      note: "Los aeropuertos pueden tener controles adicionales. Mantén la calma y pregunta si eres libre de irte.",
    },
    restaurant: {
      mapsTo: "public",
      title: "Detenido en un restaurante",
    },
    street: {
      mapsTo: "public",
      title: "Detenido en la calle",
    },
    bus: {
      mapsTo: "public",
      title: "Detenido en una estación de autobús o tren",
    },
    school: {
      mapsTo: "public",
      title: "Detenido cerca de una escuela",
    },

    // ───────────────
    // WORK
    // ───────────────
    jobsite: {
      mapsTo: "work",
      title: "Detenido en el trabajo (lugar de trabajo)",
    },
    warehouse: {
      mapsTo: "work",
      title: "Detenido en una tienda",
    },
    factory: {
      mapsTo: "work",
      title: "Detenido en una fábrica",
    },

    // ───────────────
    // VEHICLE
    // ───────────────
    traffic: {
      mapsTo: "vehicle",
      title: "Detenido en un vehículo",
    },
    checkpoint: {
      mapsTo: "vehicle",
      title: "Detenido en un retén",
    },
    rideshare: {
      mapsTo: "vehicle",
      title: "Detenido en un viaje compartido",
    },

    // ───────────────
    // DOOR
    // ───────────────
    apartment: {
      mapsTo: "door",
      title: "Hay alguien en la puerta de mi apartamento",
    },
    house: {
      mapsTo: "door",
      title: "Hay alguien en la puerta de mi casa",
    },

    // ───────────────
    // DETAINED
    // ───────────────
    jail: {
      mapsTo: "detained",
      title: "En la cárcel o en detención",
    },
    holding: {
      mapsTo: "detained",
      title: "En un centro de detención",
    },

    // ───────────────
    // HELPING
    // ───────────────
    family: {
      mapsTo: "help",
      title: "Ayudando a un familiar",
    },
    friend: {
      mapsTo: "help",
      title: "Ayudando a un amigo",
    },
  },

  zh: {
    // ───────────────
    // PUBLIC — canonical: "在公共场所被拦下"
    // ───────────────
    airport: {
      mapsTo: "public",
      title: "在机场被拦下",
      note: "机场可能有额外的安检。保持冷静，询问您是否可以离开。",
    },
    restaurant: {
      mapsTo: "public",
      title: "在餐厅被拦下",
    },
    street: {
      mapsTo: "public",
      title: "在街上被拦下",
    },
    bus: {
      mapsTo: "public",
      title: "在公交站或火车站被拦下",
    },
    school: {
      mapsTo: "public",
      title: "在学校附近被拦下",
    },

    // ───────────────
    // WORK — canonical: "在工作场所被拦下"
    // ───────────────
    jobsite: {
      mapsTo: "work",
      title: "在工地被拦下",
    },
    warehouse: {
      mapsTo: "work",
      title: "在仓库被拦下",
    },
    factory: {
      mapsTo: "work",
      title: "在工厂被拦下",
    },

    // ───────────────
    // VEHICLE — canonical: "在车里被拦下"
    // ───────────────
    traffic: {
      mapsTo: "vehicle",
      title: "驾车时被拦下",
    },
    checkpoint: {
      mapsTo: "vehicle",
      title: "在检查站被拦下",
    },
    rideshare: {
      mapsTo: "vehicle",
      title: "乘坐网约车时被拦下",
    },

    // ───────────────
    // DOOR — canonical: "有人在我家门口"
    // ───────────────
    apartment: {
      mapsTo: "door",
      title: "有人在我公寓门口",
    },
    house: {
      mapsTo: "door",
      title: "有人在我家门口",
    },

    // ───────────────
    // DETAINED — canonical: "我被拘留了"
    // ───────────────
    jail: {
      mapsTo: "detained",
      title: "我在监狱或拘留所",
    },
    holding: {
      mapsTo: "detained",
      title: "我在拘留设施中",
    },

    // ───────────────
    // HELPING — canonical: "我在帮助他人"
    // ───────────────
    family: {
      mapsTo: "help",
      title: "我在帮助家人",
    },
    friend: {
      mapsTo: "help",
      title: "我在帮助朋友",
    },
  },

  ko: {
    // ───────────────
    // PUBLIC — canonical: "공공장소에서 멈춰 세웠어요"
    // ───────────────
    airport: {
      mapsTo: "public",
      title: "공항에서 멈춰 세웠어요",
      note: "공항에서는 추가 검색이 있을 수 있습니다. 침착하게 떠날 수 있는지 물어보세요.",
    },
    restaurant: {
      mapsTo: "public",
      title: "식당에서 멈춰 세웠어요",
    },
    street: {
      mapsTo: "public",
      title: "길에서 멈춰 세웠어요",
    },
    bus: {
      mapsTo: "public",
      title: "버스·기차역에서 멈춰 세웠어요",
    },
    school: {
      mapsTo: "public",
      title: "학교 근처에서 멈춰 세웠어요",
    },

    // ───────────────
    // WORK — canonical: "직장에서 멈춰 세웠어요"
    // ───────────────
    jobsite: {
      mapsTo: "work",
      title: "작업 현장에서 멈춰 세웠어요",
    },
    warehouse: {
      mapsTo: "work",
      title: "창고에서 멈춰 세웠어요",
    },
    factory: {
      mapsTo: "work",
      title: "공장에서 멈춰 세웠어요",
    },

    // ───────────────
    // VEHICLE — canonical: "차를 세웠어요"
    // ───────────────
    traffic: {
      mapsTo: "vehicle",
      title: "운전 중 차를 세웠어요",
    },
    checkpoint: {
      mapsTo: "vehicle",
      title: "검문소에서 차를 세웠어요",
    },
    rideshare: {
      mapsTo: "vehicle",
      title: "공유 차량에서 멈춰 세웠어요",
    },

    // ───────────────
    // DOOR — canonical: "누군가 문 앞에 있어요"
    // ───────────────
    apartment: {
      mapsTo: "door",
      title: "아파트 문 앞에 누군가 있어요",
    },
    house: {
      mapsTo: "door",
      title: "집 문 앞에 누군가 있어요",
    },

    // ───────────────
    // DETAINED — canonical: "구금되었어요"
    // ───────────────
    jail: {
      mapsTo: "detained",
      title: "교도소 또는 구금 중이에요",
    },
    holding: {
      mapsTo: "detained",
      title: "구금 시설에 있어요",
    },

    // ───────────────
    // HELPING — canonical: "다른 사람을 돕고 있어요"
    // ───────────────
    family: {
      mapsTo: "help",
      title: "가족을 돕고 있어요",
    },
    friend: {
      mapsTo: "help",
      title: "친구를 돕고 있어요",
    },
  },

  vi: {
    // ───────────────
    // PUBLIC — canonical: "Tôi bị chặn ở nơi công cộng"
    // ───────────────
    airport: {
      mapsTo: "public",
      title: "Tôi bị chặn tại sân bay",
      note: "Sân bay có thể có kiểm tra bổ sung. Hãy bình tĩnh và hỏi xem bạn có được phép rời đi không.",
    },
    restaurant: {
      mapsTo: "public",
      title: "Tôi bị chặn tại nhà hàng",
    },
    street: {
      mapsTo: "public",
      title: "Tôi bị chặn trên đường phố",
    },
    bus: {
      mapsTo: "public",
      title: "Tôi bị chặn tại trạm xe buýt hoặc ga tàu",
    },
    school: {
      mapsTo: "public",
      title: "Tôi bị chặn gần trường học",
    },

    // ───────────────
    // WORK — canonical: "Tôi bị chặn tại nơi làm việc"
    // ───────────────
    jobsite: {
      mapsTo: "work",
      title: "Tôi bị chặn tại công trường",
    },
    warehouse: {
      mapsTo: "work",
      title: "Tôi bị chặn tại nhà kho",
    },
    factory: {
      mapsTo: "work",
      title: "Tôi bị chặn tại nhà máy",
    },

    // ───────────────
    // VEHICLE — canonical: "Tôi bị chặn khi đang lái xe"
    // ───────────────
    traffic: {
      mapsTo: "vehicle",
      title: "Tôi bị dừng xe khi lái xe",
    },
    checkpoint: {
      mapsTo: "vehicle",
      title: "Tôi bị chặn tại trạm kiểm soát",
    },
    rideshare: {
      mapsTo: "vehicle",
      title: "Tôi bị chặn khi đi xe chung",
    },

    // ───────────────
    // DOOR — canonical: "Có người ở trước cửa nhà tôi"
    // ───────────────
    apartment: {
      mapsTo: "door",
      title: "Có người ở trước cửa căn hộ tôi",
    },
    house: {
      mapsTo: "door",
      title: "Có người ở trước cửa nhà tôi",
    },

    // ───────────────
    // DETAINED — canonical: "Tôi bị tạm giữ"
    // ───────────────
    jail: {
      mapsTo: "detained",
      title: "Tôi đang ở trong tù hoặc bị giam giữ",
    },
    holding: {
      mapsTo: "detained",
      title: "Tôi đang ở trong cơ sở giam giữ",
    },

    // ───────────────
    // HELPING — canonical: "Tôi đang giúp người khác"
    // ───────────────
    family: {
      mapsTo: "help",
      title: "Tôi đang giúp người thân",
    },
    friend: {
      mapsTo: "help",
      title: "Tôi đang giúp bạn bè",
    },
  },
};

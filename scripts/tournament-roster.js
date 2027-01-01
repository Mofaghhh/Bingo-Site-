(function () {
	'use strict';

	// Official Tournament Roster (125 Registered Players, 30 Chosen Pairs, 3 Open Slots)
	var TOURNAMENT_ROSTER = [
	{
		"seed": 1,
		"nick": "berlair_",
		"opponent": "_Klim4ek_",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 2,
		"nick": "_Klim4ek_",
		"opponent": "berlair_",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 3,
		"nick": "localchef228",
		"opponent": "_keral_black_",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 4,
		"nick": "_keral_black_",
		"opponent": "localchef228",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 5,
		"nick": "DR_Coldness",
		"opponent": "JustATea_",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 6,
		"nick": "JustATea_",
		"opponent": "DR_Coldness",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 7,
		"nick": "SirRomawka",
		"opponent": "KiritoBlack",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 8,
		"nick": "KiritoBlack",
		"opponent": "SirRomawka",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 9,
		"nick": "GoverNed_",
		"opponent": "Fowr0",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 10,
		"nick": "Fowr0",
		"opponent": "GoverNed_",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 11,
		"nick": "EmelyaX3",
		"opponent": "Komimir0__",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 12,
		"nick": "Komimir0__",
		"opponent": "EmelyaX3",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 13,
		"nick": "yanechernay",
		"opponent": "Kvvait",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 14,
		"nick": "Kvvait",
		"opponent": "yanechernay",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 15,
		"nick": "SA1L_DX",
		"opponent": "Kenko32",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 16,
		"nick": "Kenko32",
		"opponent": "SA1L_DX",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 17,
		"nick": "Alttera",
		"opponent": "TVINKI98",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 18,
		"nick": "TVINKI98",
		"opponent": "Alttera",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 19,
		"nick": "Krimpi",
		"opponent": "SumberTheCreator",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 20,
		"nick": "SumberTheCreator",
		"opponent": "Krimpi",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 21,
		"nick": "Mslan_G",
		"opponent": "Nils9060",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 22,
		"nick": "Nils9060",
		"opponent": "Mslan_G",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 23,
		"nick": "Fi6Ka",
		"opponent": "Zavetyan",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 24,
		"nick": "Zavetyan",
		"opponent": "Fi6Ka",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 25,
		"nick": "_JYSED_",
		"opponent": "mirilop_",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 26,
		"nick": "mirilop_",
		"opponent": "_JYSED_",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 27,
		"nick": "n1rteck",
		"opponent": "Pyteshectvenik",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 28,
		"nick": "Pyteshectvenik",
		"opponent": "n1rteck",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 29,
		"nick": "ArisNight",
		"opponent": "Ib_Happy",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 30,
		"nick": "Ib_Happy",
		"opponent": "ArisNight",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 31,
		"nick": "nuslya",
		"opponent": "MarFik910",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 32,
		"nick": "MarFik910",
		"opponent": "nuslya",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 33,
		"nick": "RIcsa5c",
		"opponent": "LfyZ_",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 34,
		"nick": "LfyZ_",
		"opponent": "RIcsa5c",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 35,
		"nick": "x_conya",
		"opponent": "Me4o0n",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 36,
		"nick": "Me4o0n",
		"opponent": "x_conya",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 37,
		"nick": "rivl_mas",
		"opponent": "Ifritik",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 38,
		"nick": "Ifritik",
		"opponent": "rivl_mas",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 39,
		"nick": "gilines",
		"opponent": "zabeniks",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 40,
		"nick": "zabeniks",
		"opponent": "gilines",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 41,
		"nick": "cheqiew",
		"opponent": "Forkiiss",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 42,
		"nick": "Forkiiss",
		"opponent": "cheqiew",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 43,
		"nick": "Eta_Kvarrrr",
		"opponent": "Pahtet__",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 44,
		"nick": "Pahtet__",
		"opponent": "Eta_Kvarrrr",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 45,
		"nick": "_Ne3",
		"opponent": "play_Azim",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 46,
		"nick": "play_Azim",
		"opponent": "_Ne3",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 47,
		"nick": "TwKraystall",
		"opponent": "Derny11",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 48,
		"nick": "Derny11",
		"opponent": "TwKraystall",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 49,
		"nick": "Sevetyan",
		"opponent": "Fereden",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 50,
		"nick": "Fereden",
		"opponent": "Sevetyan",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 51,
		"nick": "PATRONIOO",
		"opponent": "Sev0n",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 52,
		"nick": "Sev0n",
		"opponent": "PATRONIOO",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 53,
		"nick": "NoNamelessMore",
		"opponent": "MrTobkins",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 54,
		"nick": "MrTobkins",
		"opponent": "NoNamelessMore",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 55,
		"nick": "MineKr1stal",
		"opponent": "SlameR_",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 56,
		"nick": "SlameR_",
		"opponent": "MineKr1stal",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 57,
		"nick": "SH4URM3N",
		"opponent": "WellDie_YT",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 58,
		"nick": "WellDie_YT",
		"opponent": "SH4URM3N",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 59,
		"nick": "Eleius_2010",
		"opponent": "chkeikka",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 60,
		"nick": "chkeikka",
		"opponent": "Eleius_2010",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 61,
		"nick": "Spear2",
		"opponent": "Itz_tTiCh_Ezz",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 62,
		"nick": "Itz_tTiCh_Ezz",
		"opponent": "Spear2",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 63,
		"nick": "OnNebulaa",
		"opponent": "PoLoLoDI",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 64,
		"nick": "PoLoLoDI",
		"opponent": "OnNebulaa",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 65,
		"nick": "AxooKnight",
		"opponent": "Nikitos_Ultra",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 66,
		"nick": "Nikitos_Ultra",
		"opponent": "AxooKnight",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 67,
		"nick": "silentkaiser",
		"opponent": "GRIDoN_",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 68,
		"nick": "GRIDoN_",
		"opponent": "silentkaiser",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 69,
		"nick": "Coftek1773",
		"opponent": "fuflik333",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 70,
		"nick": "fuflik333",
		"opponent": "Coftek1773",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 71,
		"nick": "Aznorak",
		"opponent": "LLI_Jl_I0_X_U",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 72,
		"nick": "LLI_Jl_I0_X_U",
		"opponent": "Aznorak",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 73,
		"nick": "Iwaoh",
		"opponent": "DEECABRASS",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 74,
		"nick": "DEECABRASS",
		"opponent": "Iwaoh",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 75,
		"nick": "miro980",
		"opponent": "Zitster",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 76,
		"nick": "Zitster",
		"opponent": "miro980",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 77,
		"nick": "_1Atropine3_",
		"opponent": "bodii17",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 78,
		"nick": "bodii17",
		"opponent": "_1Atropine3_",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 79,
		"nick": "neAlexei4884",
		"opponent": "Kiddy_12",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 80,
		"nick": "Kiddy_12",
		"opponent": "neAlexei4884",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 81,
		"nick": "karolparol",
		"opponent": "WaaatTTTerSoOoN",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 82,
		"nick": "WaaatTTTerSoOoN",
		"opponent": "karolparol",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 83,
		"nick": "Mr_Sewi",
		"opponent": "Endercat1058",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 84,
		"nick": "Endercat1058",
		"opponent": "Mr_Sewi",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 85,
		"nick": "_Felex",
		"opponent": "PuFfpuFFchan",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 86,
		"nick": "PuFfpuFFchan",
		"opponent": "_Felex",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 87,
		"nick": "deficiit",
		"opponent": "gribkoB",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 88,
		"nick": "gribkoB",
		"opponent": "deficiit",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 89,
		"nick": "_Deflor_",
		"opponent": "UlUTeaUlU",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 90,
		"nick": "UlUTeaUlU",
		"opponent": "_Deflor_",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 91,
		"nick": "Koshee_",
		"opponent": "Lick_Moder",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 92,
		"nick": "Lick_Moder",
		"opponent": "Koshee_",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 93,
		"nick": "Olerve1n",
		"opponent": "ArtMine_",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 94,
		"nick": "ArtMine_",
		"opponent": "Olerve1n",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 95,
		"nick": "TamST",
		"opponent": "ItsR0kot",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 96,
		"nick": "ItsR0kot",
		"opponent": "TamST",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 97,
		"nick": "WEAK_L",
		"opponent": "Flaroq",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 98,
		"nick": "Flaroq",
		"opponent": "WEAK_L",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 99,
		"nick": "Kraev",
		"opponent": "MrWey_Flof",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 100,
		"nick": "MrWey_Flof",
		"opponent": "Kraev",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 101,
		"nick": "Ravit0wo",
		"opponent": "___Dist___",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 102,
		"nick": "___Dist___",
		"opponent": "Ravit0wo",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 103,
		"nick": "Wefody",
		"opponent": "WenyaFox",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 104,
		"nick": "WenyaFox",
		"opponent": "Wefody",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 105,
		"nick": "lord_volkOG",
		"opponent": "Mantikorit",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 106,
		"nick": "Mantikorit",
		"opponent": "lord_volkOG",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 107,
		"nick": "MrFrogodil",
		"opponent": "KypTu3aHku",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 108,
		"nick": "KypTu3aHku",
		"opponent": "MrFrogodil",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 109,
		"nick": "0TVECHAU",
		"opponent": "Rai23visYT",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 110,
		"nick": "Rai23visYT",
		"opponent": "0TVECHAU",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 111,
		"nick": "FrogmanXD",
		"opponent": "SPAGICH",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 112,
		"nick": "SPAGICH",
		"opponent": "FrogmanXD",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 113,
		"nick": "Polkir",
		"opponent": "Aakariu",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 114,
		"nick": "Aakariu",
		"opponent": "Polkir",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 115,
		"nick": "Sayfers_Off",
		"opponent": "MsChiba",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 116,
		"nick": "MsChiba",
		"opponent": "Sayfers_Off",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 117,
		"nick": "Miky1d",
		"opponent": "MagmustX",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 118,
		"nick": "MagmustX",
		"opponent": "Miky1d",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 119,
		"nick": "Fr0ks1k",
		"opponent": "Teredex",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 120,
		"nick": "Teredex",
		"opponent": "Fr0ks1k",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 121,
		"nick": "Zzopi6ames",
		"opponent": "marik3k",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 122,
		"nick": "marik3k",
		"opponent": "Zzopi6ames",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 123,
		"nick": "disleksin",
		"opponent": "nezaderzhka",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 124,
		"nick": "nezaderzhka",
		"opponent": "disleksin",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 125,
		"nick": "lendysha1",
		"opponent": "lav_art",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 126,
		"nick": "lav_art",
		"opponent": "lendysha1",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 127,
		"nick": "Dipovsky_",
		"opponent": "soniccost",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 128,
		"nick": "soniccost",
		"opponent": "Dipovsky_",
		"matchType": "Случайный подбор",
		"registered": true
	}
];

	window.TOURNAMENT_ROSTER = TOURNAMENT_ROSTER;

	// Match winners advancing to Round 2+ (key: "colIndex_globalRowIndex")
	window.TOURNAMENT_RESULTS = {
		"1_0": "_Klim4ek_",
		"1_1": "localchef228",
		"1_2": "DR_Coldness",
		"1_3": "SirRomawka",
		"1_4": "Fowr0",
		"1_5": "EmelyaX3",
		"1_6": "Kvvait",
		"1_7": "SA1L_DX",
		"1_8": "Alttera",
		"1_9": "SumberTheCreator",
		"1_10": "Nils9060",
		"1_11": "Fi6Ka",
		"1_12": "mirilop_",
		"1_13": "n1rteck",
		"1_14": "ArisNight",
		"1_15": "MarFik910",
		"1_16": "LfyZ_",
		"1_17": "x_conya",
		"1_18": "Ifritik",
		"1_19": "gilines",
		"1_20": "Forkiiss",
		"1_21": "Pahtet__",
		"1_22": "_Ne3",
		"1_23": "Derny11",
		"1_24": "Fereden",
		"1_25": "PATRONIOO",
		"1_26": "MrTobkins",
		"1_27": "SlameR_",
		"1_28": "SH4URM3N",
		"1_29": "chkeikka",
		"1_30": "Spear2",
		"1_31": "OnNebulaa",
		"1_32": "Nikitos_Ultra",
		"1_33": "GRIDoN_",
		"1_34": "fuflik333",
		"1_35": "Aznorak",
		"1_36": "Iwaoh",
		"1_37": "Zitster",
		"1_38": "_1Atropine3_",
		"1_39": "neAlexei4884",
		"1_40": "karolparol",
		"1_41": "Endercat1058",
		"1_42": "PuFfpuFFchan",
		"1_43": "deficiit",
		"1_44": "UlUTeaUlU",
		"1_45": "Koshee_",
		"1_46": "ArtMine_",
		"1_47": "TamST",
		"1_48": "WEAK_L",
		"1_49": "Kraev",
		"1_50": "___Dist___",
		"1_51": "WenyaFox",
		"1_52": "lord_volkOG",
		"1_53": "KypTu3aHku",
		"1_54": "Rai23visYT",
		"1_55": "SPAGICH",
		"1_56": "Aakariu",
		"1_57": "MsChiba",
		"1_58": "MagmustX",
		"1_59": "Teredex",
		"1_60": "marik3k",
		"1_61": "nezaderzhka",
		"1_62": "lendysha1",
		"1_63": "soniccost",
		"2_0": "_Klim4ek_",
		"2_1": "DR_Coldness",
		"2_2": "Fowr0",
		"2_3": "SA1L_DX",
		"2_4": "Alttera",
		"2_5": "Fi6Ka",
		"2_6": "n1rteck",
		"2_7": "ArisNight",
		"2_8": "LfyZ_",
		"2_9": "gilines",
		"2_10": "Pahtet__",
		"2_11": "_Ne3",
		"2_12": "PATRONIOO",
		"2_13": "SlameR_",
		"2_14": "SH4URM3N",
		"2_15": "Spear2",
		"2_16": "GRIDoN_",
		"2_17": "fuflik333",
		"2_18": "Iwaoh",
		"2_19": "neAlexei4884",
		"2_20": "Endercat1058",
		"2_21": "PuFfpuFFchan",
		"2_22": "UlUTeaUlU",
		"2_23": "ArtMine_",
		"2_24": "WEAK_L",
		"2_25": "___Dist___",
		"2_26": "KypTu3aHku",
		"2_27": "SPAGICH",
		"2_28": "Aakariu",
		"2_29": "MagmustX",
		"2_30": "marik3k",
		"2_31": "soniccost",
		"3_0": "DR_Coldness",
		"3_1": "Fowr0",
		"3_2": "Alttera",
		"3_3": "ArisNight",
		"3_4": "gilines",
		"3_5": "Pahtet__",
		"3_6": "SlameR_",
		"3_7": "Spear2",
		"3_8": "fuflik333",
		"3_9": "Iwaoh",
		"3_10": "Endercat1058",
		"3_11": "ArtMine_",
		"3_12": "___Dist___",
		"3_13": "KypTu3aHku",
		"3_14": "Aakariu",
		"3_15": "marik3k",
		"4_0": "Fowr0",
		"4_1": "Alttera",
		"4_2": "Pahtet__",
		"4_3": "Spear2",
		"4_4": "Iwaoh",
		"4_5": "Endercat1058",
		"4_6": "___Dist___"
	};

	window.getPlayerAvatarUrl = function (nick, size) {
		if (!nick || nick.indexOf('Слот') === 0 || nick.indexOf('Slot') === 0) {
			return '/Bingo-Site-/assets/avatars/Steve.png';
		}
		return '/Bingo-Site-/assets/avatars/' + encodeURIComponent(nick) + '.png?v=20261202e';
	};
})();

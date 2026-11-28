(function () {
	'use strict';

	// Official Tournament Roster (128 Registered Players, 29 Chosen Pairs, 0 Open Slots)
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
		"opponent": "CherryTigggo",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 4,
		"nick": "CherryTigggo",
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
		"opponent": "qStoryteller",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 22,
		"nick": "qStoryteller",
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
		"nick": "Itz_tTiCh_Ezz",
		"opponent": "ArtMine_",
		"matchType": "Выбранная пара",
		"registered": true
	},
	{
		"seed": 28,
		"nick": "ArtMine_",
		"opponent": "Itz_tTiCh_Ezz",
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
		"opponent": "Teredex",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 62,
		"nick": "Teredex",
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
		"opponent": "Coftek1773",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 66,
		"nick": "Coftek1773",
		"opponent": "AxooKnight",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 67,
		"nick": "silentkaiser",
		"opponent": "KarrimencatYt",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 68,
		"nick": "KarrimencatYt",
		"opponent": "silentkaiser",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 69,
		"nick": "DEECABRASS",
		"opponent": "Pyteshectvenik",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 70,
		"nick": "Pyteshectvenik",
		"opponent": "DEECABRASS",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 71,
		"nick": "MeNotCloy",
		"opponent": "LLI_Jl_I0_X_U",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 72,
		"nick": "LLI_Jl_I0_X_U",
		"opponent": "MeNotCloy",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 73,
		"nick": "_riment",
		"opponent": "GRIDoN_",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 74,
		"nick": "GRIDoN_",
		"opponent": "_riment",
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
		"opponent": "LenSiryshka",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 80,
		"nick": "LenSiryshka",
		"opponent": "neAlexei4884",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 81,
		"nick": "karolparol",
		"opponent": "Dolo2ez",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 82,
		"nick": "Dolo2ez",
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
		"nick": "deficiit",
		"opponent": "_Felex",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 86,
		"nick": "_Felex",
		"opponent": "deficiit",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 87,
		"nick": "gribkoB",
		"opponent": "milxxzz",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 88,
		"nick": "milxxzz",
		"opponent": "gribkoB",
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
		"opponent": "n1rteck",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 94,
		"nick": "n1rteck",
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
		"nick": "PuFfpuFFchan",
		"opponent": "MrWey_Flof",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 100,
		"nick": "MrWey_Flof",
		"opponent": "PuFfpuFFchan",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 101,
		"nick": "Ravit0wo",
		"opponent": "WeretiKo",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 102,
		"nick": "WeretiKo",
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
		"nick": "Nikitos_Ultra",
		"opponent": "MeyerHold",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 118,
		"nick": "MeyerHold",
		"opponent": "Nikitos_Ultra",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 119,
		"nick": "Fr0ks1k",
		"opponent": "Miky1d",
		"matchType": "Случайный подбор",
		"registered": true
	},
	{
		"seed": 120,
		"nick": "Miky1d",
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

	window.getPlayerAvatarUrl = function (nick, size) {
		size = size || 32;
		if (!nick || nick.indexOf('Слот') === 0 || nick.indexOf('Slot') === 0) {
			return 'https://mc-heads.net/avatar/Steve/' + size;
		}
		return 'https://mc-heads.net/avatar/' + encodeURIComponent(nick) + '/' + size;
	};
})();
